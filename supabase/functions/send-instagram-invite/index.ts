import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";
import { eligibleInviteNumbers, isStopReply } from "../_shared/instagramInviteEligibility.ts";
import { instagramInviteTemplate } from "./template.ts";
import { whatsappRecipient } from "../_shared/whatsappRecipient.ts";

const CAMPAIGN = "instagram_follow";
const json = (b: unknown, status = 200) =>
  new Response(JSON.stringify(b), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
const Body = z.object({ dryRun: z.boolean().default(true) });

async function pageAll<T>(fetchPage: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: unknown }>) {
  const all: T[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await fetchPage(from, from + 999);
    if (error) throw error;
    all.push(...(data || []));
    if (!data || data.length < 1000) return all;
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const parsed = Body.safeParse(await req.json().catch(() => ({})));
    if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
    const URL_ = Deno.env.get("SUPABASE_URL")!;
    const KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const auth = req.headers.get("Authorization");
    if (!auth) return json({ error: "Unauthorized" }, 401);
    const admin = createClient(URL_, KEY);
    const { data: u } = await admin.auth.getUser(auth.replace("Bearer ", ""));
    if (!u?.user) return json({ error: "Unauthorized" }, 401);

    const { data: profile } = await admin.from("profiles").select("store_id, role").eq("user_id", u.user.id).maybeSingle();
    const storeId = profile?.store_id;
    if (!storeId) return json({ error: "No store" }, 403);
    if (profile.role !== "owner") {
      const { data: perm } = await admin.from("user_permissions").select("can_customers").eq("user_id", u.user.id).eq("store_id", storeId).maybeSingle();
      if (!perm?.can_customers) return json({ error: "No access to Customers" }, 403);
    }

    const visitors = await pageAll((a, b) => admin.from("shop_visitors").select("phone, marketing_consent").not("marketing_consent", "is", null).order("id").range(a, b));
    const inbound = await pageAll((a, b) => admin.from("whatsapp_inbound_log").select("from_phone, message_text").eq("store_id", storeId).order("id").range(a, b));
    const sent = await pageAll((a, b) => admin.from("marketing_messages").select("phone").eq("store_id", storeId).eq("campaign", CAMPAIGN).eq("status", "sent").order("id").range(a, b));
    const optedOut = inbound.filter((m: any) => isStopReply(m.message_text)).map((m: any) => m.from_phone || "");
    const targets = eligibleInviteNumbers(visitors as any, optedOut, sent.map((s: any) => s.phone));

    if (parsed.data.dryRun) return json({ eligible: targets.length });

    const API_KEY = Deno.env.get("WHATSAPP_API_KEY");
    const API_URL = Deno.env.get("WHATSAPP_API_URL");
    if (!API_KEY || !API_URL) return json({ error: "WhatsApp service is not configured" }, 500);
    const { data: draft } = await admin.from("instagram_campaign_drafts").select("template_name").eq("store_id", storeId).maybeSingle();
    const template = draft?.template_name || "originee_instagram_follow_v1";

    let ok = 0, failed = 0;
    for (const phone of targets) {
      let error: string | null = null;
      try {
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Basic ${API_KEY}` },
          body: JSON.stringify({ ...whatsappRecipient(phone), callbackData: `${CAMPAIGN}_${Date.now()}`, type: "Template", template: instagramInviteTemplate(template) }),
        });
        const text = await res.text();
        let body: any = null; try { body = JSON.parse(text); } catch { /* not json */ }
        if (!res.ok || body?.result === false) error = `API ${res.status}: ${text.slice(0, 200)}`;
      } catch (e) { error = e instanceof Error ? e.message : "send failed"; }
      error ? failed++ : ok++;
      await admin.from("marketing_messages").insert({ store_id: storeId, phone, campaign: CAMPAIGN, status: error ? "failed" : "sent", error, created_by: u.user.id });
      await new Promise((r) => setTimeout(r, 200));
    }
    return json({ eligible: targets.length, sent: ok, failed });
  } catch (e) {
    console.error("send-instagram-invite", e);
    return json({ error: e instanceof Error ? e.message : "Unknown error" }, 500);
  }
});
