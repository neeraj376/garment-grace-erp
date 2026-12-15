import { describe, expect, it } from "vitest";
import { instagramInviteTemplate } from "../../supabase/functions/send-instagram-invite/template";

describe("instagram invitation template", () => {
  it("fills the two body values the approved ogn_insta_follow template expects", () => {
    expect(instagramInviteTemplate("ogn_insta_follow")).toEqual({
      name: "ogn_insta_follow",
      languageCode: "en",
      bodyValues: ["instagram.com/originee.store", "Originee"],
    });
  });
  it("sends static templates without body values", () => {
    expect(instagramInviteTemplate("originee_instagram_follow_v1")).toEqual({ name: "originee_instagram_follow_v1", languageCode: "en" });
  });
});
