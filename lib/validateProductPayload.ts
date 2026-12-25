import { extractProductImages, type ProductCategory } from "./supabase";
import { resolveProductImageList } from "./resolveImageUrl";
import { normalizeCategoryName } from "./categories";

const MAX_IMAGES = 12;
const MAX_IMAGE_URL_LENGTH = 1000;
const MAX_CATEGORY_LENGTH = 60;

export type ValidatedProductPayload =
  | {
      ok: true;
      data: {
        name: string;
        price: number;
        mrp: number | null;
        category: ProductCategory;
        stock: number;
        description: string | null;
        image_url: string | null;
        images: string[];
      };
    }
  | { ok: false; error: string };

/**
 * Validates and normalizes admin product create/update payloads, including optional MRP,
 * custom categories, multi-image arrays, and `image_url = images[0]` fallback.
 */
export async function validateAndNormalizeProductPayload(
  body: Record<string, unknown>,
  defaultStock: number
): Promise<ValidatedProductPayload> {
  const { name, price, mrp, category, stock, description, image_url, images } = body;

  if (!name || typeof name !== "string" || name.trim().length === 0) {
    return { ok: false, error: "Product name is required" };
  }

  if (name.trim().length > 150) {
    return { ok: false, error: "Product name cannot exceed 150 characters" };
  }

  if (description && typeof description === "string" && description.length > 5000) {
    return { ok: false, error: "Description cannot exceed 5,000 characters" };
  }

  if (images !== undefined && !Array.isArray(images)) {
    return { ok: false, error: "Images must be a list of URLs" };
  }

  const rawCandidates = extractProductImages(
    typeof image_url === "string" ? image_url : null,
    images
  );

  if (rawCandidates.length > MAX_IMAGES) {
    return { ok: false, error: `Maximum ${MAX_IMAGES} images allowed per product` };
  }

  for (const url of rawCandidates) {
    if (url.length > MAX_IMAGE_URL_LENGTH) {
      return { ok: false, error: "Image URL cannot exceed 1,000 characters" };
    }
  }

  const numericPrice = Number(price);
  if (Number.isNaN(numericPrice) || numericPrice <= 0) {
    return { ok: false, error: "Valid price in ₹ is required" };
  }

  let mrpInPaise: number | null = null;
  if (mrp !== undefined && mrp !== null && String(mrp).trim() !== "") {
    const numericMrp = Number(mrp);
    if (Number.isNaN(numericMrp) || numericMrp <= 0) {
      return { ok: false, error: "M.R.P. must be a positive amount in ₹" };
    }
    if (numericMrp <= numericPrice) {
      return {
        ok: false,
        error: "M.R.P. must be greater than the selling price",
      };
    }
    mrpInPaise = Math.round(numericMrp * 100);
  }

  const normalizedCategory = normalizeCategoryName(
    typeof category === "string" ? category : ""
  );
  if (!normalizedCategory) {
    return { ok: false, error: "Category is required" };
  }
  if (normalizedCategory.length > MAX_CATEGORY_LENGTH) {
    return {
      ok: false,
      error: `Category name cannot exceed ${MAX_CATEGORY_LENGTH} characters`,
    };
  }

  const numericStock =
    stock !== undefined && stock !== null
      ? parseInt(String(stock), 10)
      : defaultStock;
  if (Number.isNaN(numericStock) || numericStock < 0) {
    return { ok: false, error: "Stock must be a non-negative number" };
  }

  const resolved = await resolveProductImageList(
    images,
    typeof image_url === "string" ? image_url : null
  );

  return {
    ok: true,
    data: {
      name: name.trim(),
      price: Math.round(numericPrice * 100),
      mrp: mrpInPaise,
      category: normalizedCategory,
      stock: numericStock,
      description: typeof description === "string" ? description.trim() || null : null,
      image_url: resolved.image_url,
      images: resolved.images,
    },
  };
}
