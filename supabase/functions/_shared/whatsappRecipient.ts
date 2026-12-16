import { normalizeIndianMobile } from "./instagramInviteEligibility.ts";

// Interakt receives the dialing code separately from the ten-digit mobile.
export function whatsappRecipient(raw: string): { countryCode: "+91"; phoneNumber: string } {
  const digits = String(raw ?? "").replace(/\D/g, "").replace(/^0+/, "");
  const phoneNumber = normalizeIndianMobile(digits);
  if (!phoneNumber) throw new Error("Invalid Indian mobile number: enter a valid 10-digit number with optional +91 prefix");
  return { countryCode: "+91", phoneNumber };
}