import { describe, it, expect } from "vitest";
import { eligibleInviteNumbers, isStopReply } from "@/lib/instagramInviteEligibility";

const wa = { channels: ["whatsapp", "sms"] };
describe("Instagram invite recipients", () => {
  it("includes only visitors who agreed to WhatsApp", () => {
    expect(eligibleInviteNumbers([
      { phone: "9876543210", marketing_consent: wa },
      { phone: "9876543211", marketing_consent: null },
      { phone: "9876543212", marketing_consent: { channels: ["email"] } },
    ], [], [])).toEqual(["9876543210"]);
  });
  it("skips people who replied STOP", () => {
    expect(eligibleInviteNumbers([{ phone: "+91 98765 43210", marketing_consent: wa }], ["919876543210"], [])).toEqual([]);
  });
  it("does not send twice", () => {
    expect(eligibleInviteNumbers([{ phone: "9876543210", marketing_consent: wa }, { phone: "09876543210", marketing_consent: wa }], [], [])).toEqual(["9876543210"]);
    expect(eligibleInviteNumbers([{ phone: "9876543210", marketing_consent: wa }], [], ["9876543210"])).toEqual([]);
  });
  it("recognises STOP replies", () => {
    expect(isStopReply(" Stop ")).toBe(true);
    expect(isStopReply("don't stop the sale")).toBe(false);
  });
});
