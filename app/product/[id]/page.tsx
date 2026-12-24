import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { createServerClient, type DatabaseProduct, type Product } from "@/lib/supabase";
import ProductDetailClient from "@/components/ProductDetailClient";
import { resolveDirectImageUrl } from "@/lib/resolveImageUrl";
import { isDummyImageUrl, STORE_INFO } from "@/lib/storeConfig";

export const revalidate = 3600; // 1 hour ISR for product pages

// Pre-render product pages statically at build time
export async function generateStaticParams() {
  try {
    const supabase = createServerClient();
    const { data } = await supabase.from("products").select("id");
    if (data && data.length > 0) {
      return data.map((p) => ({ id: p.id }));
    }
  } catch (err) {
    console.error("Static params generation error:", err);
  }

  return [];
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// React cache() deduplicates getProduct between generateMetadata and ProductDetailPage
const getProduct = cache(async (id: string): Promise<Product | null> => {
  if (!UUID_REGEX.test(id)) {
    return null;
  }

  try {
    const supabase = createServerClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (!error && data) {
      const item = data as DatabaseProduct & { description?: string; specs?: string };
      const rupees = Math.round(item.price / 100);
      let cleanUrl = item.image_url || "";
      if (cleanUrl.includes("ibb.co") && !cleanUrl.includes("i.ibb.co")) {
        cleanUrl = await resolveDirectImageUrl(cleanUrl);
      }
      return {
        id: item.id,
        name: item.name,
        price: `₹${rupees.toLocaleString("en-IN")}`,
        price_in_paise: item.price,
        category: item.category,
        image_url: cleanUrl,
        stock: item.stock,
        specs: item.specs,
        description: item.description,
        created_at: item.created_at,
      };
    }
  } catch (err) {
    console.error("Failed to fetch product:", err);
  }

  return null;
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return { title: "Product Not Found" };
  }

  const formattedPrice =
    typeof product.price === "string"
      ? product.price
      : `₹${product.price.toLocaleString("en-IN")}`;

  const description =
    product.description ||
    `Buy ${product.name} (${formattedPrice}) — wholesale & retail electronics and home appliances at ${STORE_INFO.name}, Mumbra, Thane.`;

  // Exclude placeholder/dummy image URLs from Open Graph SEO metadata
  const ogImages =
    product.image_url && !isDummyImageUrl(product.image_url)
      ? [{ url: product.image_url, alt: product.name }]
      : undefined;

  return {
    title: product.name,
    description,
    alternates: {
      canonical: `/product/${product.id}`,
    },
    openGraph: {
      title: `${product.name} — ${STORE_INFO.name}`,
      description,
      url: `/product/${product.id}`,
      ...(ogImages ? { images: ogImages } : {}),
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  const priceRupees =
    typeof product.price_in_paise === "number"
      ? Math.round(product.price_in_paise / 100)
      : parseInt(String(product.price).replace(/[^\d]/g, ""), 10) || 0;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description:
      product.description ||
      `${product.name} — available for wholesale & retail at ${STORE_INFO.name}, Mumbra, Thane.`,
    ...(product.image_url && !isDummyImageUrl(product.image_url)
      ? { image: [product.image_url] }
      : {}),
    offers: {
      "@type": "Offer",
      url: `${STORE_INFO.siteUrl}/product/${product.id}`,
      priceCurrency: "INR",
      price: priceRupees,
      availability:
        typeof product.stock === "number" && product.stock <= 0
          ? "https://schema.org/OutOfStock"
          : "https://schema.org/InStock",
      seller: {
        "@id": `${STORE_INFO.siteUrl}/#store`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient product={product} />
    </>
  );
}
