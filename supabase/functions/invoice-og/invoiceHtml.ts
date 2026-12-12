import { INSTAGRAM_NEW_PAGE_URL, instagramInvoiceDisplayUrl } from "../_shared/instagramPage.ts";

export interface InvoiceHtmlData {
  storeName: string;
  storeAddress: string;
  storePhone: string;
  storeGst: string;
  invoiceNumber: string;
  date: string;
  customerName: string;
  customerMobile: string;
  items: { name: string; sku: string; qty: number; price: number; total: number }[];
  subtotal: number;
  taxAmount: number;
  discount: number;
  total: number;
  paymentMethod: string;
}

const escapeHtml = (value: unknown) =>
  String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const money = (value: number) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

// A complete, standalone invoice document. WhatsApp can attach this HTML file,
// while the same markup opens directly in a browser with working links.
export function generateInvoiceHtml(data: InvoiceHtmlData): string {
  const rows = data.items.map((item) => `
    <tr>
      <td><strong>${escapeHtml(item.name)}</strong>${item.sku ? `<small>${escapeHtml(item.sku)}</small>` : ""}</td>
      <td class="number">${escapeHtml(item.qty)}</td>
      <td class="number">${money(item.price)}</td>
      <td class="number"><strong>${money(item.total)}</strong></td>
    </tr>`).join("");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escapeHtml(data.invoiceNumber)} — ${escapeHtml(data.storeName)}</title>
  <style>
    *{box-sizing:border-box}body{margin:0;background:#f3f5f9;color:#1a1a2e;font:14px/1.5 Arial,sans-serif}
    .invoice{max-width:800px;margin:24px auto;background:#fff;box-shadow:0 4px 24px rgba(20,30,60,.1)}
    .instagram{padding:20px;text-align:center;background:#eef3ff;border-bottom:4px solid #2446a6}
    .instagram h2{margin:0 0 5px;font-size:24px}.instagram p{margin:0 0 14px;color:#415069}
    .instagram a{display:inline-block;padding:11px 20px;border-radius:7px;background:#2446a6;color:#fff;font-weight:700;text-decoration:none}
    .instagram small{display:block;margin-top:9px;color:#2446a6}
    .content{padding:28px}.store{text-align:center;border-bottom:1px solid #e3e7ef;padding-bottom:20px}
    .store h1{margin:0 0 6px;font-size:27px}.store p{margin:3px 0;color:#606a7c}
    .details{display:flex;justify-content:space-between;gap:20px;padding:22px 0}.details h2{margin:0 0 5px;font-size:18px}
    .details p{margin:3px 0;color:#606a7c}.right{text-align:right}
    table{width:100%;border-collapse:collapse}th{padding:11px 10px;background:#1a1a2e;color:#fff;text-align:left}
    td{padding:12px 10px;border-bottom:1px solid #e8ebf1;vertical-align:top}td small{display:block;color:#778095;margin-top:2px}
    .number{text-align:right;white-space:nowrap}.totals{width:310px;max-width:100%;margin:20px 0 0 auto}
    .totals div{display:flex;justify-content:space-between;padding:5px 0}.totals .grand{margin-top:8px;padding:12px;background:#1a1a2e;color:#fff;font-size:18px;font-weight:700}
    footer{padding:20px;text-align:center;color:#8991a0;font-size:12px}
    @media(max-width:600px){.invoice{margin:0}.content{padding:18px}.details{display:block}.right{text-align:left;margin-top:18px}th,td{padding:9px 5px;font-size:12px}}
    @media print{body{background:#fff}.invoice{margin:0;box-shadow:none}.instagram a{color:#fff}}
  </style>
</head>
<body>
  <main class="invoice">
    <section class="instagram">
      <h2>Follow us on Instagram</h2>
      <p>For new arrivals &amp; stock updates</p>
      <a href="${escapeHtml(INSTAGRAM_NEW_PAGE_URL)}" target="_blank" rel="noopener noreferrer">Follow @originalsurpluswholesale</a>
      <small>${escapeHtml(instagramInvoiceDisplayUrl(INSTAGRAM_NEW_PAGE_URL))}</small>
    </section>
    <div class="content">
      <header class="store">
        <h1>${escapeHtml(data.storeName)}</h1>
        ${data.storeAddress ? `<p>${escapeHtml(data.storeAddress)}</p>` : ""}
        ${data.storePhone ? `<p>Phone: ${escapeHtml(data.storePhone)}</p>` : ""}
        ${data.storeGst ? `<p>GSTIN: ${escapeHtml(data.storeGst)}</p>` : ""}
      </header>
      <section class="details">
        <div><h2>INVOICE</h2><p><strong>${escapeHtml(data.invoiceNumber)}</strong></p><p>Date: ${escapeHtml(data.date)}</p></div>
        <div class="right"><p>Customer: <strong>${escapeHtml(data.customerName)}</strong></p>${data.customerMobile ? `<p>Mobile: ${escapeHtml(data.customerMobile)}</p>` : ""}<p>Payment: ${escapeHtml(data.paymentMethod.toUpperCase())}</p></div>
      </section>
      <table>
        <thead><tr><th>ITEM</th><th class="number">QTY</th><th class="number">PRICE</th><th class="number">TOTAL</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <section class="totals">
        <div><span>Subtotal:</span><strong>${money(data.subtotal)}</strong></div>
        <div><span>Tax:</span><strong>${money(data.taxAmount)}</strong></div>
        ${data.discount > 0 ? `<div><span>Discount:</span><strong>−${money(data.discount)}</strong></div>` : ""}
        <div class="grand"><span>TOTAL</span><span>${money(data.total)}</span></div>
      </section>
    </div>
    <footer>Generated by Garment Grace ERP</footer>
  </main>
</body>
</html>`;
}
