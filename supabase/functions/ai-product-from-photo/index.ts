// Reads frames from a product video and extracts every distinct product (with size & quantity) via Lovable AI.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { inlineFrame, resolveFramePath } from "./frameMedia.ts";
import { keepAliveJson } from "./keepAlive.ts";
import { parseRecognizedProducts } from "./productResponse.ts";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { GatewayError, streamResponse } from "npm:@lovable.dev/ai-gateway@0.1.21";
import type {} from "../_shared/ai-gateway/models.d.ts";

const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

const PRODUCT = {
  type: "object",
  additionalProperties: false,
  properties: {
    name: { type: "string" },
    brand: { type: ["string", "null"] },
    category: { type: ["string", "null"] },
    subcategory: { type: ["string", "null"] },
    size: { type: ["string", "null"] },
    color: { type: ["string", "null"] },
    material: { type: ["string", "null"] },
    description: { type: ["string", "null"] },
    quantity: { type: "integer" },
    best_frame: { type: "integer" },
    angle_frames: { type: "array", items: { type: "integer" } },
  },
  required: ["angle_frames", "name", "brand", "category", "subcategory", "size", "color", "material", "description", "quantity", "best_frame"],
};
const SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: { products: { type: "array", items: PRODUCT } },
  required: ["products"],
};

const PROMPT = (n: number) => `You are cataloguing garments for an Indian clothing store inventory. The ${n} images are frames (numbered 0 to ${n - 1}, in order) taken from ONE video in which products are shown one after another.
Identify every DISTINCT product (a distinct product = same item, same colour, same size). The same piece seen in several frames counts once.
If several identical pieces (same design, colour AND size) are shown, count them in quantity. Different sizes of the same design are separate entries.
Size is written on a tag, label, sticker or paper (e.g. S, M, L, XL, 32, 34, 40). Read it exactly; null if not visible.
For each product return: name (short retail title like "Brand Men's Slim Fit Cotton Shirt"), brand (from logo/tag, null if unknown),
category (one of: Shirts, T-Shirts, Polo T-Shirts, Jeans, Trousers, Lowers, Shorts, Jackets, Sweatshirts, Hoodies, Blazers, Kurtas, Dresses, Tops, Sets, Shoes, Accessories),
subcategory (e.g. Men, Women, Kids), color, material (if visible on tag), description (1-2 sentences), quantity (pieces seen, minimum 1),
best_frame (index of the frame showing the product most clearly, sharp, unobstructed and fully visible, for its photo),
angle_frames (up to 2 OTHER frame indexes showing the SAME product clearly from a clearly DIFFERENT angle or side, e.g. back, side, close-up of detail; empty array if no such distinct angle exists — never repeat near-identical shots or frames of other products).`;

const SPEECH = (segs: { start: number; end: number; text: string }[]) => `
The person in the video also speaks. Here is what they said, with the time (in seconds) it was said:
${segs.map(s => `[${s.start.toFixed(0)}s-${s.end.toFixed(0)}s] ${s.text}`).join("\n")}
Each frame label shows its time. When the speaker says a quantity (in English or Hindi, e.g. "5 pieces", "is ke 10 hai", "paanch", "dozen") for a product,
match it to the product shown at or just before that time (or the product they name/describe) and USE THE SPOKEN QUANTITY instead of your visual count.
Also use spoken sizes, brands or colours if the tag isn't readable. Otherwise count visually.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    const auth = req.headers.get("Authorization") || "";
    if (!auth.startsWith("Bearer ")) return json({ error: "Unauthorized" }, 401);
    const url = Deno.env.get("SUPABASE_URL");
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
    if (!url || !anonKey) return json({ error: "Product recognition is not configured" }, 500);
    const userClient = createClient(url, anonKey, { global: { headers: { Authorization: auth } } });
    const { data: u } = await userClient.auth.getUser();
    if (!u?.user) return json({ error: "Unauthorized" }, 401);

    const body = await req.json();
    const frames: string[] = Array.isArray(body.frameUrls) ? body.frameUrls.slice(0, 40) : body.imageUrl ? [body.imageUrl] : [];
    if (!frames.length) return json({ error: "frameUrls required" }, 400);
    const { data: profile } = await userClient.from("profiles").select("store_id").eq("user_id", u.user.id).maybeSingle();
    if (!profile?.store_id) return json({ error: "Store access denied" }, 403);
    let paths: string[];
    try {
      paths = frames.map(frame => resolveFramePath(frame, url, profile.store_id));
    } catch {
      return json({ error: "Video frame does not belong to this store" }, 403);
    }
    const recognize = async (): Promise<Response> => {
    // Supply bytes directly: remote image downloads can time out at the AI provider.
    // Use the caller's storage permissions, not privileged or arbitrary URL fetches.
    const inlineFrames: string[] = [];
    let totalBytes = 0;
    for (const path of paths) {
      const { data: source, error: downloadError } = await userClient.storage.from("product-media").download(path);
      if (downloadError || !source) return json({ error: "Could not read a video frame. Please choose the video again." }, 422);
      totalBytes += source.size;
      if (totalBytes > 40 * 1024 * 1024) return json({ error: "Video frames are too large. Please split this video into shorter clips." }, 413);
      inlineFrames.push(await inlineFrame(source));
    }
    const times: number[] = Array.isArray(body.frameTimes) ? body.frameTimes.map(Number) : [];
    const segs = (Array.isArray(body.transcript) ? body.transcript : [])
      .filter((t: any) => t && typeof t.text === "string" && t.text.trim())
      .slice(0, 60)
      .map((t: any) => ({ start: Number(t.start) || 0, end: Number(t.end) || 0, text: String(t.text).slice(0, 2000) }));

    const stream = await streamResponse({
      model: "openai/gpt-6-astra",
      reasoning: { effort: "medium", summary: "auto" },
      include: ["reasoning.encrypted_content"],
      text: { format: { type: "json_schema", name: "products", strict: true, schema: SCHEMA } },
      input: [{
        role: "user",
        content: [
          { type: "input_text", text: PROMPT(frames.length) + (segs.length ? SPEECH(segs) : "") },
          ...inlineFrames.flatMap((f, i) => [
            { type: "input_text", text: Number.isFinite(times[i]) ? `Frame ${i} (at ${times[i].toFixed(1)}s):` : `Frame ${i}:` },
            { type: "input_image", image_url: f },
          ]),
        ],
      }],
    }, { maxRetries: 0, signal: req.signal });

    let text = "", refusal = "";
    for await (const event of stream) {
      if (event.type === "response.output_text.delta") text += event.delta || "";
      else if (event.type === "response.refusal.delta") refusal += event.delta || "";
    }
    if (!text) return json({ error: refusal || "AI returned no products for this video" }, 422);

    const result = parseRecognizedProducts(text);
    if (result.partial && !result.products.length) {
      return json({
        error: refusal || "AI couldn't finish reading this video. Please split it into shorter clips and try again.",
      }, 422);
    }
    return json({
      products: result.products,
      ...(result.partial ? {
        warning: "AI couldn't finish reading every product. The complete products found are shown below; check the video and upload it again for anything missing.",
      } : {}),
    });
    };
    // Start sending bytes before frame downloads and AI reasoning, not just afterwards.
    // Older clients retain their normal HTTP error statuses.
    return body.keepAlive === true ? keepAliveJson(recognize, corsHeaders) : await recognize();
  } catch (e) {
    if (req.signal.aborted) return new Response(null, { status: 499 });
    if (e instanceof GatewayError) {
      const message = e.httpStatus === 402
        ? "AI credits exhausted. Add credits in Settings → Plans & credits."
        : e.httpStatus === 429
          ? "AI is busy, please try again in a moment."
          : "AI could not read this video. Please try again.";
      return json({ error: message }, e.httpStatus && e.httpStatus < 500 ? e.httpStatus : 502);
    }
    return json({ error: e instanceof Error ? e.message : String(e) }, 500);
  }
});
