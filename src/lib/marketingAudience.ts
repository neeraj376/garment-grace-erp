import { hasWhatsappConsent, normalizeIndianMobile } from "@/lib/instagramInviteEligibility";

export type AudienceSource = "customer" | "visitor";
export interface AudienceRow {
  key: string;
  id: string;
  source: AudienceSource;
  name: string | null;
  mobile: string;
  invitedAt: string | null;
  /** Customers follow the existing invite flow; shop visitors need recorded WhatsApp consent. */
  canSend: boolean;
}

const phoneKey = (raw: string | null | undefined) =>
  normalizeIndianMobile(raw) || (raw || "").replace(/\D/g, "");

/**
 * One Marketing list from Customers and Shop Visitors. A visitor whose number
 * already belongs to a customer is not listed twice, and repeat visitor
 * records for one number collapse into a single row.
 */
export function buildMarketingAudience(
  customers: { id: string; name: string | null; mobile: string | null; group_invite_sent_at: string | null }[],
  visitors: { id: string; name: string | null; phone: string | null; marketing_consent: unknown }[],
  sentLog: { phone: string | null; created_at: string }[],
): AudienceRow[] {
  const sentAt = new Map<string, string>();
  for (const s of sentLog) {
    const k = phoneKey(s.phone);
    if (k && (!sentAt.has(k) || sentAt.get(k)! < s.created_at)) sentAt.set(k, s.created_at);
  }
  const rows: AudienceRow[] = [];
  const seen = new Set<string>();
  for (const c of customers) {
    if (!c.mobile) continue;
    const k = phoneKey(c.mobile);
    if (k) seen.add(k);
    rows.push({ key: `c:${c.id}`, id: c.id, source: "customer", name: c.name, mobile: c.mobile, invitedAt: c.group_invite_sent_at, canSend: true });
  }
  const byPhone = new Map<string, AudienceRow>();
  for (const v of visitors) {
    const k = phoneKey(v.phone);
    if (!k || seen.has(k)) continue;
    const consent = hasWhatsappConsent(v.marketing_consent);
    const existing = byPhone.get(k);
    if (existing && (existing.canSend || !consent)) continue;
    byPhone.set(k, { key: `v:${v.id}`, id: v.id, source: "visitor", name: v.name, mobile: v.phone!, invitedAt: sentAt.get(k) ?? null, canSend: consent });
  }
  return [...rows, ...byPhone.values()];
}
