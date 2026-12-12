export const VISITOR_CONSENT_VERSION = 'originee-store-updates-v1';
export const VISITOR_CONSENT_TEXT = 'I agree to receive information about Originee only, including latest stock updates, new arrivals and store news, by email, WhatsApp or SMS using the contact details I verify.';

export function requireVisitorConsent(accepted: unknown) {
  if (accepted !== true) throw new Error('Please agree to receive Originee store updates before continuing.');
}

export function visitorConsentRecord(accepted: unknown, channel: 'email' | 'mobile', contact: string, acceptedAt = new Date().toISOString()) {
  requireVisitorConsent(accepted);
  return {
    version: VISITOR_CONSENT_VERSION,
    text: VISITOR_CONSENT_TEXT,
    accepted_at: acceptedAt,
    channels: channel === 'email' ? ['email'] : ['whatsapp', 'sms'],
    verified_contact: contact,
    verification: channel === 'email' ? 'email_otp' : 'mobile_otp',
    source: 'shop_visitor_gate',
  };
}