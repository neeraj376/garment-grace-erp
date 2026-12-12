import { describe, expect, it } from 'vitest';
import { requireVisitorConsent, visitorConsentRecord, VISITOR_CONSENT_TEXT } from '@/lib/visitorConsent';

describe('Visitor store-update consent', () => {
  it.each([undefined, false, null, 'true', 1])('rejects anything other than explicit true: %s', value => {
    expect(() => requireVisitorConsent(value)).toThrow('Please agree');
  });
  it('records store-only email consent for the verified email, not an optional phone', () => {
    expect(visitorConsentRecord(true, 'email', 'visitor@example.com', '2026-12-12T12:00:00Z')).toEqual({
      version: 'originee-store-updates-v1', text: VISITOR_CONSENT_TEXT, accepted_at: '2026-12-12T12:00:00Z',
      channels: ['email'], verified_contact: 'visitor@example.com', verification: 'email_otp', source: 'shop_visitor_gate',
    });
  });
  it('records WhatsApp and SMS only for the verified mobile number', () => {
    const result = visitorConsentRecord(true, 'mobile', '919876543210');
    expect(result.channels).toEqual(['whatsapp', 'sms']);
    expect(result.verified_contact).toBe('919876543210');
    expect(result.accepted_at).toMatch(/^\d{4}-\d{2}-\d{2}T/);
  });
});