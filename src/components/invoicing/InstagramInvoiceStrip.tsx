// Inline styles survive the invoice print window's copied HTML.
import { INSTAGRAM_NEW_PAGE_URL, instagramInvoiceDisplayUrl } from "@/lib/instagramInvoice";

export default function InstagramInvoiceStrip() {
  return (
    <div style={{ background: "#eef3ff", borderBottom: "3px solid #2446a6", padding: "20px 16px", textAlign: "center", fontFamily: "Arial, sans-serif", color: "#16213e", marginBottom: 12, breakInside: "avoid" }}>
      <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.25 }}>Follow us on Instagram</div>
      <p style={{ fontSize: 14, margin: "8px 0 14px", lineHeight: 1.5 }}>For new arrivals &amp; stock updates</p>
      <a href={INSTAGRAM_NEW_PAGE_URL} target="_blank" rel="noopener noreferrer" style={{ display: "inline-block", background: "#2446a6", color: "#fff", fontSize: 16, fontWeight: 700, textDecoration: "none", padding: "12px 20px", borderRadius: 8, lineHeight: 1.4 }}>
        Follow @originalsurpluswholesale ↗
      </a>
      <div style={{ fontSize: 11, marginTop: 10, overflowWrap: "anywhere" }}>{instagramInvoiceDisplayUrl(INSTAGRAM_NEW_PAGE_URL)}</div>
    </div>
  );
}
