export type InvoiceCountLine = { quantity: number };

export type InvoiceCounts = { products: number; pieces: number };

/**
 * Counts what is on an invoice: how many separate products were added and how
 * many pieces those add up to in total. Blank or broken quantities count as 0
 * pieces so a half-filled row never inflates the total.
 */
export function countInvoiceItems<T extends InvoiceCountLine>(lines: T[]): InvoiceCounts {
  return lines.reduce<InvoiceCounts>(
    (acc, line) => {
      const qty = Number(line?.quantity);
      const pieces = Number.isFinite(qty) && qty > 0 ? Math.trunc(qty) : 0;
      return { products: acc.products + 1, pieces: acc.pieces + pieces };
    },
    { products: 0, pieces: 0 },
  );
}
