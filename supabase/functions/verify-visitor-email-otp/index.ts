import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3.25.76";
import { visitorConsentRecord } from "../_shared/visitorConsent.ts";

function normalizePhone(raw: string): string | null {
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return null;
  if (digits.length === 10) return "91" + digits;
  if (digits.length === 12 && digits.startsWith("91")) return digits;
  if (digits.length === 11 && digits.startsWith("0")) return "91" + digits.slice(1);
  return digits;
}


Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const parsed = z.object({ name: z.string().trim().min(2).max(100), email: z.string().trim().email().max(255), phone: z.string().max(20).nullable().optional(), code: z.string().regex(/^\d{6}$/), marketingConsent: z.literal(true, { errorMap: () => ({ message: 'Store-update consent is required.' }) }) }).safeParse(await req.json());
    if (!parsed.success) return new Response(JSON.stringify({ valid: false, error: 'Valid contact details and explicit store-update consent are required.' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    const { name, email, phone, code, marketingConsent } = parsed.data;

    const cleanEmail = String(email).trim().toLowerCase();

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const { data: rows, error: fetchErr } = await supabase
      .from("shop_email_otps")
      .select("*")
      .ilike("email", cleanEmail)
      .eq("used", false)
      .gte("expires_at", new Date().toISOString())
      .order("created_at", { ascending: false })
      .limit(1);
    if (fetchErr) throw fetchErr;

    const otp = rows?.[0];
    if (!otp) {
      return new Response(JSON.stringify({ valid: false, error: "OTP expired. Please request a new one." }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (otp.attempts >= 5) {
      await supabase.from("shop_email_otps").update({ used: true }).eq("id", otp.id);
      return new Response(JSON.stringify({ valid: false, error: "Too many attempts. Request a new OTP." }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    if (otp.code !== String(code).trim()) {
      await supabase.from("shop_email_otps").update({ attempts: otp.attempts + 1 }).eq("id", otp.id);
      return new Response(JSON.stringify({ valid: false, error: "Invalid OTP" }), {
        status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    await supabase.from("shop_email_otps").update({ used: true }).eq("id", otp.id);

    const cleanName = String(name).trim().slice(0, 100);
    const normalizedPhone = phone ? normalizePhone(phone) : null;
    const consent = visitorConsentRecord(marketingConsent, 'email', cleanEmail);

    // Lookup existing by email
    const { data: existing } = await supabase
      .from("shop_visitors")
      .select("id, verified_at")
      .ilike("email", cleanEmail)
      .maybeSingle();

    let visitor;
    if (existing) {
      const { data, error: updateError } = await supabase
        .from("shop_visitors")
        .update({
          name: cleanName,
          marketing_consent: consent,
          last_seen_at: new Date().toISOString(),
          ...(normalizedPhone ? { phone: normalizedPhone } : {}),
        })
        .eq("id", existing.id)
        .select("id, name, email, phone, verified_at")
        .single();
      if (updateError) throw updateError;
      visitor = data;
    } else {
      const { data, error: insErr } = await supabase
        .from("shop_visitors")
        .insert({ name: cleanName, email: cleanEmail, phone: normalizedPhone, marketing_consent: consent })
        .select("id, name, email, phone, verified_at")
        .single();
      if (insErr) throw insErr;
      visitor = data;
      
    }

    return new Response(JSON.stringify({ valid: true, visitor }), {
      status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err: any) {
    console.error("verify-visitor-email-otp error:", err);
    return new Response(JSON.stringify({ error: err?.message ?? "Internal error" }), {
      status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
