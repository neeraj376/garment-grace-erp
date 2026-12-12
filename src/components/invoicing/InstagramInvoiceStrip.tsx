// Slim "follow us on Instagram" bar shown at the very top of every invoice.
// Inline styles only: the invoice print paths copy this markup into a fresh
// window whose stylesheet does not include Tailwind.
import {
  INSTAGRAM_NEW_PAGE_URL,
  instagramInvoiceDisplayUrl,
} from "@/lib/instagramInvoice";

export default function InstagramInvoiceStrip() {
  return (
    <div
      style={{
        background: "#f4f6fb",
        borderBottom: "1px solid #e5e7eb",
        padding: "7px 12px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
        fontSize: 12,
        color: "#1a1a2e",
        marginBottom: 12,
      }}
    >
      Follow us on Instagram for new arrivals &amp; stock updates:{" "}
      <a
        href={INSTAGRAM_NEW_PAGE_URL}
        target="_blank"
        rel="noreferrer"
        style={{ color: "#1a1a2e", fontWeight: 700, textDecoration: "underline" }}
      >
        {instagramInvoiceDisplayUrl(INSTAGRAM_NEW_PAGE_URL)}
      </a>
    </div>
  );
}
