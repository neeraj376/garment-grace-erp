export interface InvoiceTemplateInput {
  templateName: string;
  customerName: string;
  invoiceNumber: string;
  totalAmount: string;
  invoiceUrl: string;
  invoiceHtmlUrl: string;
  invoiceImageUrl?: string;
}

// The approved Originee invoice template has a DOCUMENT header and these body
// variables: customer name, total bill amount, and clickable e-bill URL.
export function isHtmlInvoiceTemplate(templateName: string): boolean {
  return templateName === "originee_invoice" || templateName === "originee_invoice_html";
}

export function buildInvoiceTemplate(input: InvoiceTemplateInput): Record<string, unknown> {
  const template: Record<string, unknown> = {
    name: input.templateName,
    languageCode: "en",
    bodyValues: isHtmlInvoiceTemplate(input.templateName)
      ? [input.customerName || "Customer", `₹${input.totalAmount || "0"}`, input.invoiceUrl]
      : [input.customerName || "Customer", input.invoiceNumber || "N/A", `₹${input.totalAmount || "0"}`],
  };

  if (isHtmlInvoiceTemplate(input.templateName)) {
    template.headerValues = [input.invoiceHtmlUrl];
    // originee_invoice has no buttons; the e-bill URL is a body variable.
    return template;
  }

  template.headerValues = [input.invoiceImageUrl || input.invoiceUrl];
  template.buttonValues = { "0": [input.invoiceUrl] };
  return template;
}
