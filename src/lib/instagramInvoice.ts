// Shared wording for the Instagram line printed at the top of every invoice.
import { INSTAGRAM_NEW_PAGE_URL } from "./instagramBanner";

export { INSTAGRAM_NEW_PAGE_URL };

// "https://www.instagram.com/originalsurpluswholesale/" -> "instagram.com/originalsurpluswholesale"
export function instagramInvoiceDisplayUrl(url: string): string {
  return url
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/+$/, "");
}

export const INSTAGRAM_INVOICE_LINE = `Follow us on Instagram for new arrivals & stock updates: ${instagramInvoiceDisplayUrl(INSTAGRAM_NEW_PAGE_URL)}`;
