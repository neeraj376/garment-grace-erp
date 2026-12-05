import { describe, expect, it } from "vitest";
import { parseRecognizedProducts } from "../../supabase/functions/ai-product-from-photo/productResponse";

const product = (name: string) => ({
  name,
  brand: "Brand",
  category: "Blazers",
  subcategory: "Men",
  size: "Medium",
  color: "Blue",
  material: null,
  description: "A blazer.",
  quantity: 1,
  best_frame: 0,
  angle_frames: [1],
});

describe("AI video product response parsing", () => {
  it("returns every product from complete structured output", () => {
    const products = [product("Blue blazer"), product("Grey blazer")];
    expect(parseRecognizedProducts(JSON.stringify({ products }))).toEqual({ products, partial: false });
  });

  it("keeps complete products when the reply ends in an unterminated string", () => {
    const products = [product("Blue blazer"), product("Grey blazer")];
    const unfinished = `{"products":[${products.map(item => JSON.stringify(item)).join(",")},{"name":"Light blue blazer","brand":null,"description":"Unfinished`;
    expect(parseRecognizedProducts(unfinished)).toEqual({ products, partial: true });
  });

  it("ignores a refusal appended after a complete products array", () => {
    const products = [product("Blue blazer")];
    const result = parseRecognizedProducts(`${JSON.stringify({ products })}I'm sorry, but I cannot assist with that request.`);
    expect(result).toEqual({ products, partial: false });
  });

  it("does not invent a product from an unfinished first item or a refusal", () => {
    expect(parseRecognizedProducts('{"products":[{"name":"Unfinished')).toEqual({ products: [], partial: true });
    expect(parseRecognizedProducts("I'm sorry, but I cannot assist with that request.")).toEqual({ products: [], partial: true });
  });
});
