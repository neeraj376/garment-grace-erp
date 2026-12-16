import { describe, expect, it } from "vitest";
import { whatsappRecipient } from "../../supabase/functions/_shared/whatsappRecipient";

describe("WhatsApp default Indian recipient", () => {
  it.each(["9810699887", "+91 98106 99887", "919810699887", "09810699887", "00919810699887"])(
    "uses +91 and the same ten-digit mobile for %s", (phone) => {
      expect(whatsappRecipient(phone)).toEqual({ countryCode: "+91", phoneNumber: "9810699887" });
    },
  );
  it("preserves a ten-digit mobile starting with 91", () => {
    expect(whatsappRecipient("9123456789")).toEqual({ countryCode: "+91", phoneNumber: "9123456789" });
  });
  it.each(["", "12345", "1234567890", "+449810699887", "91919810699887"])(
    "rejects invalid or non-Indian numbers instead of inventing a dialing code: %s", (phone) => {
      expect(() => whatsappRecipient(phone)).toThrow("Invalid Indian mobile number");
    },
  );
});