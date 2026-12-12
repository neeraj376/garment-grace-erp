import { describe, expect, it } from "vitest";
import { buildInvoiceTemplate, isHtmlInvoiceTemplate } from "../../supabase/functions/_shared/invoiceTemplate";

describe("HTML WhatsApp invoice", () => {
  it("uses the approved Originee invoice template as an HTML document", () => {
    expect(isHtmlInvoiceTemplate("originee_invoice")).toBe(true);
    const template = buildInvoiceTemplate({
      templateName: "originee_invoice",
      customerName: "Nikhil",
      invoiceNumber: "INV-MXHS3X0V",
      totalAmount: "380",
      invoiceUrl: "https://originee-store.com/invoice/invoice-id",
      invoiceHtmlUrl: "https://example.com/functions/v1/invoice-og/invoice-id?format=html",
      invoiceImageUrl: "https://example.com/functions/v1/invoice-og/invoice-id?format=image",
    });

    expect(template.headerValues).toEqual([
      "https://example.com/functions/v1/invoice-og/invoice-id?format=html",
    ]);
    expect(template.buttonValues).toBeUndefined();
    expect(JSON.stringify(template)).not.toContain("format=image");
  });

  it("puts the amount and clickable e-bill link in the approved template fields", () => {
    const template = buildInvoiceTemplate({
      templateName: "originee_invoice",
      customerName: "Nikhil",
      invoiceNumber: "INV-MXHS3X0V",
      totalAmount: "380",
      invoiceUrl: "https://originee-store.com/invoice/invoice-id",
      invoiceHtmlUrl: "https://example.com/invoice.html",
    });

    expect(template.bodyValues).toEqual([
      "Nikhil",
      "₹380",
      "https://originee-store.com/invoice/invoice-id",
    ]);
  });
});
