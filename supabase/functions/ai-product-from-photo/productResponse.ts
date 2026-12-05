export type RecognizedProduct = Record<string, unknown>;
export type ProductResponseResult = {
  products: RecognizedProduct[];
  /** True when at least one product may be missing or incomplete. */
  partial: boolean;
};

const nullableStringFields = [
  "brand", "category", "subcategory", "size", "color", "material", "description",
] as const;

function isCompleteProduct(value: unknown): value is RecognizedProduct {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const product = value as Record<string, unknown>;
  return typeof product.name === "string" && product.name.trim().length > 0
    && nullableStringFields.every(key => product[key] === null || typeof product[key] === "string")
    && Number.isInteger(product.quantity) && Number(product.quantity) >= 1
    && Number.isInteger(product.best_frame) && Number(product.best_frame) >= 0
    && Array.isArray(product.angle_frames)
    && product.angle_frames.every(frame => Number.isInteger(frame) && Number(frame) >= 0);
}

/**
 * Reads strict structured output, while retaining complete products if the
 * provider stops halfway through the final item or appends a refusal message.
 */
export function parseRecognizedProducts(raw: string): ProductResponseResult {
  const text = raw.trim();
  if (text) {
    try {
      const root = JSON.parse(text) as { products?: unknown };
      if (Array.isArray(root?.products) && root.products.every(isCompleteProduct)) {
        return { products: root.products, partial: false };
      }
    } catch {
      // A provider can end a streamed response before closing the JSON value.
    }
  }

  const keyIndex = text.indexOf('"products"');
  const arrayStart = keyIndex >= 0 ? text.indexOf("[", keyIndex + 10) : -1;
  if (arrayStart < 0) return { products: [], partial: true };

  const products: RecognizedProduct[] = [];
  let objectStart = -1;
  let depth = 0;
  let inString = false;
  let escaped = false;
  let arrayClosed = false;
  let skippedObject = false;

  for (let i = arrayStart + 1; i < text.length; i += 1) {
    const char = text[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') {
      inString = true;
      continue;
    }
    if (char === "{") {
      if (depth === 0) objectStart = i;
      depth += 1;
      continue;
    }
    if (char === "}" && depth > 0) {
      depth -= 1;
      if (depth === 0 && objectStart >= 0) {
        try {
          const candidate: unknown = JSON.parse(text.slice(objectStart, i + 1));
          if (isCompleteProduct(candidate)) products.push(candidate);
          else skippedObject = true;
        } catch {
          skippedObject = true;
        }
        objectStart = -1;
      }
      continue;
    }
    if (char === "]" && depth === 0) {
      arrayClosed = true;
      break;
    }
  }

  return { products, partial: !arrayClosed || skippedObject };
}
