import type { MetadataRoute } from "next";
import { STORE_INFO } from "@/lib/storeConfig";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/about", "/contact", "/privacy-policy", "/terms", "/product/"],
        disallow: ["/admin", "/admin/", "/api/", "/cart"],
      },
    ],
    sitemap: `${STORE_INFO.siteUrl}/sitemap.xml`,
    host: STORE_INFO.siteUrl,
  };
}
