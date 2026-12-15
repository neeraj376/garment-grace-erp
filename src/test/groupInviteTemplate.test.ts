import { describe, expect, it } from "vitest";
import { DEFAULT_GROUP_INVITE_TEMPLATE, groupInviteTemplate } from "../../supabase/functions/send-whatsapp-group-invite/template";

describe("group invitation template", () => {
  it("uses the requested new default with no variable fields", () => {
    expect(DEFAULT_GROUP_INVITE_TEMPLATE).toBe("ogn_grp_invite");
    expect(groupInviteTemplate(DEFAULT_GROUP_INVITE_TEMPLATE, "Nikhil", "https://example.com/new"))
      .toEqual({ name: "ogn_grp_invite", languageCode: "en" });
  });
  it("sends the requested existing-link static template without replacement fields", () => {
    expect(groupInviteTemplate("originee_whatsappgroup_invite", "Nikhil", "https://example.com/new"))
      .toEqual({ name: "originee_whatsappgroup_invite", languageCode: "en" });
  });
  it("preserves the existing variable-template fields", () => {
    expect(groupInviteTemplate("group_invite", "Nikhil", "https://example.com/new"))
      .toEqual({ name: "group_invite", languageCode: "en", bodyValues: ["Nikhil"], buttonValues: { "0": ["https://example.com/new"] } });
  });
});