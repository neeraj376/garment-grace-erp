import { describe, expect, it } from 'vitest';
import { campaignAudience, campaignMessages, campaignSchema } from '@/lib/instagramCampaign';

describe('Instagram invitation campaign', () => {
  it('uses the supplied new Instagram destination in every channel', () => {
    const url = 'https://www.instagram.com/originalsurpluswholesale/';
    const draft = campaignMessages(url);
    expect(campaignSchema.safeParse(draft).success).toBe(true);
    for (const body of [draft.whatsapp_body, draft.email_body, draft.sms_body]) expect(body).toContain(url);
  });
  it('deduplicates phone prefixes across customers and visitors and emails case insensitively', () => {
    expect(campaignAudience([
      { mobile: '+91 98765 43210', email: 'Test@example.com' },
      { mobile: '09876543210', email: 'test@example.com' },
      { mobile: '9123456780', email: 'other@example.com' },
    ], [{ phone: '9876543210', email: 'TEST@example.com' }])).toEqual({ phones: 2, indianMobiles: 2, visitorPhones: 1, additionalCustomers: 1, emails: 2 });
  });
  it('does not count missing or invalid contact details as usable email or Indian mobile', () => {
    expect(campaignAudience([{ mobile: '123', email: 'invalid' }, { mobile: '', email: null }], [])).toEqual({ phones: 1, indianMobiles: 0, visitorPhones: 0, additionalCustomers: 1, emails: 0 });
  });
  it('rejects an unrelated URL for the Instagram destination', () => {
    expect(campaignSchema.safeParse({ ...campaignMessages('https://example.com/page') }).success).toBe(false);
  });
});
