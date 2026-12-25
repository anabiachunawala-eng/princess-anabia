import { createServerClient } from "./supabase";

export const DEFAULT_CATEGORIES = ["Clothing", "Accessories", "Home", "Care"] as const;

export function normalizeCategoryName(raw?: string | null): string {
  if (!raw || typeof raw !== "string") return "";
  return raw.trim().replace(/\s+/g, " ");
}

/**
 * Merges category lists while deduplicating case-insensitively (preferring earlier nicely-cased entries).
 */
export function mergeUniqueCategories(
  ...lists: Array<Array<string | null | undefined>>
): string[] {
  const map = new Map<string, string>();
  for (const list of lists) {
    for (const raw of list) {
      const normalized = normalizeCategoryName(raw);
      if (!normalized) continue;
      const key = normalized.toLowerCase();
      if (!map.has(key)) {
        map.set(key, normalized);
      }
    }
  }
  return Array.from(map.values());
}

/**
 * Loads saved categories from `public.categories` plus any distinct category already present on `products`.
 */
export async function getAdminCategories(): Promise<string[]> {
  try {
    const supabase = createServerClient();
    const [{ data: catRows }, { data: prodRows }] = await Promise.all([
      supabase.from("categories").select("name").order("created_at", { ascending: true }),
      supabase.from("products").select("category"),
    ]);

    const saved = Array.isArray(catRows) ? catRows.map((r) => r.name) : [];
    const fromProducts = Array.isArray(prodRows) ? prodRows.map((r) => r.category) : [];

    return mergeUniqueCategories(saved, [...DEFAULT_CATEGORIES], fromProducts);
  } catch (err) {
    console.warn("Failed to load categories, falling back to defaults:", err);
    return [...DEFAULT_CATEGORIES];
  }
}

/**
 * Ensures a custom category is stored in `public.categories` and returns its canonical cased name.
 */
export async function ensureCategoryExists(rawCategory: string): Promise<string> {
  const normalized = normalizeCategoryName(rawCategory);
  if (!normalized) return normalized;

  try {
    const supabase = createServerClient();
    const { data: existing } = await supabase
      .from("categories")
      .select("name")
      .ilike("name", normalized)
      .maybeSingle();

    if (existing?.name) {
      return existing.name;
    }

    const { data: inserted } = await supabase
      .from("categories")
      .insert({ name: normalized })
      .select("name")
      .maybeSingle();

    return inserted?.name || normalized;
  } catch (err) {
    console.warn("Failed to persist custom category:", err);
    return normalized;
  }
}
