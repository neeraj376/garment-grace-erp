// Who may receive the Instagram WhatsApp invite: only visitors whose recorded
// consent includes WhatsApp, minus anyone who replied STOP or was already sent it.
export type ConsentVisitor = { phone: string | null; marketing_consent: unknown };

export function normalizeIndianMobile(raw: string | null | undefined): string | null {
  let d = (raw || "").replace(/\D/g, "");
  if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

export function hasWhatsappConsent(consent: unknown): boolean {
  if (!consent || typeof consent !== "object") return false;
  const ch = (consent as { channels?: unknown }).channels;
  return Array.isArray(ch) && ch.includes("whatsapp");
}

export function isStopReply(text: string | null | undefined): boolean {
  return /^\s*(stop|unsubscribe|stop all|opt ?out)\s*[.!]*\s*$/i.test(text || "");
}

export function eligibleInviteNumbers(
  visitors: ConsentVisitor[],
  optedOut: Iterable<string>,
  alreadySent: Iterable<string>,
): string[] {
  const blocked = new Set<string>();
  for (const p of [...optedOut, ...alreadySent]) { const n = normalizeIndianMobile(p); if (n) blocked.add(n); }
  const out = new Set<string>();
  for (const v of visitors) {
    if (!hasWhatsappConsent(v.marketing_consent)) continue;
    const n = normalizeIndianMobile(v.phone);
    if (n && !blocked.has(n)) out.add(n);
  }
  return [...out];
}
