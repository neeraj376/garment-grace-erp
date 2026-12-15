import { describe, expect, it } from "vitest";
import { groupInviteTemplate } from "../../supabase/functions/send-whatsapp-group-invite/template";

describe("group invitation template", () => {
  it("sends the requested existing-link static template without replacement fields", () => {
    expect(groupInviteTemplate("originee_whatsappgroup_invite", "Nikhil", "https://example.com/new"))
      .toEqual({ name: "originee_whatsappgroup_invite", languageCode: "en" });
  });
  it("preserves the existing variable-template fields", () => {
    expect(groupInviteTemplate("group_invite", "Nikhil", "https://example.com/new"))
      .toEqual({ name: "group_invite", languageCode: "en", bodyValues: ["Nikhil"], buttonValues: { "0": ["https://example.com/new"] } });
  });
});