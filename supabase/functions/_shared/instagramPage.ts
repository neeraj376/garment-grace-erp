// The new Instagram page and the wording shown at the top of every invoice.
// Kept in _shared so invoice-og and send-invoice-email render the same line.
export const INSTAGRAM_NEW_PAGE_URL = "https://www.instagram.com/originalsurpluswholesale/";

export function instagramInvoiceDisplayUrl(url: string): string {
  return url
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/+$/, "");
}

export const INSTAGRAM_INVOICE_LINE = `Follow us on Instagram for new arrivals & stock updates: ${instagramInvoiceDisplayUrl(INSTAGRAM_NEW_PAGE_URL)}`;
