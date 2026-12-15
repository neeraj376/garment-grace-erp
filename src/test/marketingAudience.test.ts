import { describe, it, expect } from "vitest";
import { buildMarketingAudience } from "@/lib/marketingAudience";

const consent = { channels: ["whatsapp"] };

describe("Marketing audience", () => {
  it("lists shop visitors with a mobile number beside customers, tagged by source", () => {
    const rows = buildMarketingAudience(
      [{ id: "c1", name: "A", mobile: "9810699887", group_invite_sent_at: null }],
      [
        { id: "v1", name: "B", phone: "+91 98111 22233", marketing_consent: null },
        { id: "v2", name: "No phone", phone: null, marketing_consent: null },
      ],
      [],
    );
    expect(rows.map((r) => [r.source, r.id])).toEqual([["customer", "c1"], ["visitor", "v1"]]);
  });

  it("does not list a visitor twice or repeat a number that is already a customer", () => {
    const rows = buildMarketingAudience(
      [{ id: "c1", name: "A", mobile: "09810699887", group_invite_sent_at: null }],
      [
        { id: "v1", name: "A", phone: "919810699887", marketing_consent: null },
        { id: "v2", name: "B", phone: "9811122233", marketing_consent: null },
        { id: "v3", name: "B", phone: "+919811122233", marketing_consent: consent },
      ],
      [],
    );
    expect(rows.map((r) => r.key)).toEqual(["c:c1", "v:v3"]);
  });

  it("lets a shop visitor be messaged only with recorded WhatsApp consent", () => {
    const rows = buildMarketingAudience([], [
      { id: "v1", name: "B", phone: "9811122233", marketing_consent: null },
      { id: "v2", name: "C", phone: "9811122244", marketing_consent: { channels: ["email"] } },
      { id: "v3", name: "D", phone: "9811122255", marketing_consent: consent },
    ], []);
    expect(rows.map((r) => r.canSend)).toEqual([false, false, true]);
  });

  it("marks a visitor invited from the group invite log", () => {
    const rows = buildMarketingAudience([], [
      { id: "v1", name: "B", phone: "9811122233", marketing_consent: consent },
    ], [{ phone: "+919811122233", created_at: "2026-12-15T10:00:00Z" }]);
    expect(rows[0].invitedAt).toBe("2026-12-15T10:00:00Z");
  });
});
