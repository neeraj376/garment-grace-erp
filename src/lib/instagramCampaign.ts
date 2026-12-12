import { z } from 'zod';

export const instagramUrlSchema = z.string().url().refine((value) => {
  const url = new URL(value);
  return url.protocol === 'https:' && ['instagram.com', 'www.instagram.com'].includes(url.hostname) && /^\/[A-Za-z0-9_.]+\/?$/.test(url.pathname) && !url.search && !url.hash;
}, 'Use the HTTPS link to an Instagram profile.');

export const campaignSchema = z.object({
  instagram_url: instagramUrlSchema,
  template_name: z.string().regex(/^[a-z0-9_]{2,40}$/),
  whatsapp_body: z.string().trim().min(1).max(700),
  email_subject: z.string().trim().min(1).max(150),
  email_body: z.string().trim().min(1).max(5000),
  sms_body: z.string().trim().min(1).max(480),
});
export type InstagramCampaignDraft = z.infer<typeof campaignSchema>;
export function campaignMessages(url: string): InstagramCampaignDraft {
  return {
    instagram_url: url,
    template_name: 'originee_instagram_follow_v1',
    whatsapp_body: `Hello from Originee!\n\nWe have a new Instagram page. Follow us for our latest arrivals, stock updates and store news:\n${url}\n\nThank you for supporting Originee. Reply STOP to opt out of promotional WhatsApp messages.`,
    email_subject: 'Follow Originee on our new Instagram page',
    email_body: `Hello,\n\nOriginee has a new Instagram page! Follow us for our latest arrivals, stock updates and store news.\n\nFollow us here: ${url}\n\nThank you for supporting Originee.\nThe Originee team\n\nThe sending service must add a working unsubscribe link before this email is sent.`,
    sms_body: `Originee has a new Instagram page! Follow us for arrivals and stock updates: ${url} Reply STOP to opt out.`,
  };
}
export function normalizeCampaignPhone(value: string | null | undefined) {
  let digits = (value || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
}
export function campaignAudience(customers: { mobile: string | null; email: string | null }[], visitors: { phone: string | null; email: string | null }[]) {
  const visitorPhones = new Set(visitors.map(v => normalizeCampaignPhone(v.phone)).filter(Boolean));
  const phones = new Set([...visitorPhones, ...customers.map(c => normalizeCampaignPhone(c.mobile)).filter(Boolean)]);
  const emails = new Set([...customers, ...visitors].map(c => (c.email || '').trim().toLowerCase()).filter(e => z.string().email().safeParse(e).success));
  return {
    phones: phones.size,
    indianMobiles: [...phones].filter(p => /^[6-9]\d{9}$/.test(p)).length,
    visitorPhones: visitorPhones.size,
    additionalCustomers: [...phones].filter(p => !visitorPhones.has(p)).length,
    emails: emails.size,
  };
}
