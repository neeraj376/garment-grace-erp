import { INSTAGRAM_NEW_PAGE_URL, instagramInvoiceDisplayUrl } from "../_shared/instagramPage.ts";

// Templates approved with body variables: {{1}} = Instagram page, {{2}} = store name.
const TWO_VALUE_TEMPLATES = ["ogn_insta_follow"];

export function instagramInviteTemplate(name: string) {
  return {
    name,
    languageCode: "en",
    ...(TWO_VALUE_TEMPLATES.includes(name)
      ? { bodyValues: [instagramInvoiceDisplayUrl(INSTAGRAM_NEW_PAGE_URL), "Originee"] }
      : {}),
  };
}
