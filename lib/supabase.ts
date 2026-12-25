import { createClient } from "@supabase/supabase-js";

export type ProductCategory = string;

export interface DatabaseProduct {
  id: string;
  name: string;
  price: number; // Stored in paise, e.g. 280000 = ₹2,800.00
  mrp?: number | null; // Optional M.R.P. stored in paise
  category: ProductCategory;
  image_url: string | null;
  images?: string[] | null;
  stock: number;
  specs?: string | null;
  description?: string | null;
  created_at: string;
}

export interface Product {
  id: string;
  name: string;
  price: string | number; // Formatted string, e.g. "₹2,800", or numeric rupees
  price_in_paise?: number;
  mrp?: string | number;
  mrp_in_paise?: number;
  category: ProductCategory;
  image_url: string;
  images?: string[];
  stock?: number;
  specs?: string;
  description?: string;
  created_at?: string;
}

export interface CartItem {
  id: string;
  name: string;
  category: string;
  price: number; // Value in INR rupees for cart computations
  formatted_price?: string;
  specs?: string;
  image_url: string;
  quantity: number;
}

/**
 * Normalizes and deduplicates product gallery images while preserving order
 * and keeping backwards compatibility with legacy single `image_url` rows.
 */
export function extractProductImages(
  imageUrl?: string | null,
  images?: unknown
): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  const list = [
    ...(Array.isArray(images) ? images : []),
    ...(imageUrl ? [imageUrl] : []),
  ];

  for (const item of list) {
    if (typeof item !== "string") continue;
    const trimmed = item.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    result.push(trimmed);
  }

  return result;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder-project.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "placeholder-anon-key";

/**
 * Browser client singleton
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Supabase server client for Server Components, Route Handlers, and Server Actions
 * Disables session persistence to ensure request isolation
 */
export function createServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || supabaseUrl;
  // Use SUPABASE_SERVICE_ROLE_KEY on the server to safely bypass RLS; falls back to anon key
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    supabaseAnonKey;

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
