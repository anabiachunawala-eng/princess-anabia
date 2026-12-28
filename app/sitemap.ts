import type { MetadataRoute } from "next";
import { createServerClient } from "@/lib/supabase";
import { STORE_INFO } from "@/lib/storeConfig";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = STORE_INFO.siteUrl;
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("products")
      .select("id, created_at")
      .order("created_at", { ascending: false });

    if (!error && data && data.length > 0) {
      const productRoutes: MetadataRoute.Sitemap = data.map((product) => ({
        url: `${baseUrl}/product/${product.id}`,
        lastModified: product.created_at ? new Date(product.created_at) : now,
        changeFrequency: "weekly",
        priority: 0.8,
      }));
      return [...staticRoutes, ...productRoutes];
    }
  } catch (err) {
    console.error("Failed to generate dynamic product sitemap entries:", err);
  }

  return staticRoutes;
}
