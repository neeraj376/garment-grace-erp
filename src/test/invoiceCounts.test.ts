import { describe, it, expect } from "vitest";
import { countInvoiceItems } from "@/lib/invoiceCounts";

describe("invoice item counter", () => {
  it("empty invoice has no items", () => {
    expect(countInvoiceItems([])).toEqual({ products: 0, pieces: 0 });
  });

  it("adds pieces across sizes of the same product", () => {
    const cart = [{ quantity: 2 }, { quantity: 3 }, { quantity: 1 }];
    expect(countInvoiceItems(cart)).toEqual({ products: 3, pieces: 6 });
  });

  it("treats a blank quantity as zero pieces", () => {
    const cart = [{ quantity: NaN }, { quantity: 4 }];
    expect(countInvoiceItems(cart)).toEqual({ products: 2, pieces: 4 });
  });
});
