"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import { extractProductImages, type Product } from "@/lib/supabase";
import { useCartStore } from "@/store/cartStore";
import OrderModal from "@/components/OrderModal";
import { getCategoryTheme, SOLID_BLUR_DATA_URL } from "@/lib/categoryTheme";
import { getProductPricing } from "@/lib/pricing";

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const galleryImages = extractProductImages(product.image_url, product.images);

  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [fallbackDirectUrls, setFallbackDirectUrls] = useState<Record<string, boolean>>({});
  const [added, setAdded] = useState(false);
  const [notifyModalOpen, setNotifyModalOpen] = useState(false);

  const catTheme = getCategoryTheme(product.category);
  const safeIndex =
    activeIndex >= 0 && activeIndex < galleryImages.length ? activeIndex : 0;
  const activeUrl = galleryImages[safeIndex] || "";

  const isDirectCdn = Boolean(
    activeUrl &&
      (activeUrl.includes("cloudinary.com") ||
        activeUrl.includes("ibb.co") ||
        activeUrl.includes("googleusercontent.com"))
  );
  const fallbackDirect = Boolean(activeUrl && fallbackDirectUrls[activeUrl]);
  const imageError = Boolean(!activeUrl || failedImages[activeUrl]);

  const handleImageError = () => {
    if (!activeUrl) return;
    if (!fallbackDirect && !isDirectCdn) {
      setFallbackDirectUrls((prev) => ({ ...prev, [activeUrl]: true }));
    } else {
      setFailedImages((prev) => ({ ...prev, [activeUrl]: true }));
    }
  };

  const addItem = useCartStore((state) => state.addItem);

  const isOutOfStock = product.stock === 0;
  const isLowStock =
    product.stock !== undefined && product.stock > 0 && product.stock < 5;

  let stockStatusDot = "bg-emerald-600";
  let stockStatusText = "In stock";

  if (isOutOfStock) {
    stockStatusDot = "bg-red-600";
    stockStatusText = "Currently out of stock";
  } else if (isLowStock) {
    stockStatusDot = "bg-amber-500";
    stockStatusText = `Only ${product.stock} left`;
  }

  const handleAddToCart = () => {
    if (isOutOfStock) return;

    const numericPrice =
      typeof product.price === "number"
        ? product.price
        : parseInt(product.price.toString().replace(/[^\d]/g, ""), 10) || 0;

    const formattedPrice =
      typeof product.price === "string"
        ? product.price
        : `₹${product.price.toLocaleString("en-IN")}`;

    addItem(
      {
        id: product.id,
        name: product.name,
        category: product.category,
        price: numericPrice,
        formatted_price: formattedPrice,
        specs: product.specs,
        image_url: galleryImages[0] || product.image_url,
      },
      1
    );

    setAdded(true);
    toast.success("Added to bag");
    setTimeout(() => setAdded(false), 1500);
  };

  const { formattedPrice, formattedMrp, discountPercent } = getProductPricing(
    product.price,
    product.mrp,
    product.mrp_in_paise
  );

  return (
    <div className="w-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-24">
        {/* Top Navigation */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[13px] text-[var(--muted)] hover:text-[var(--accent)] transition-colors group"
          >
            <span className="transition-transform duration-150 group-hover:-translate-x-0.5">
              ←
            </span>
            <span>Back to shop</span>
          </Link>
        </div>

        {/* Product Layout: 60% Image Gallery Left / 40% Details Right on Desktop */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* Left Column (60% Desktop) - Gallery */}
          <div className="w-full lg:w-[60%] flex-shrink-0 space-y-3">
            <div className="aspect-[4/5] w-full bg-[var(--ghost)] overflow-hidden relative border border-[var(--line)]/70">
              {imageError ? (
                <div className="w-full h-full bg-[var(--ghost)] flex items-center justify-center text-[var(--muted)] text-[13px] select-none">
                  Image unavailable
                </div>
              ) : (
                <Image
                  key={activeUrl}
                  src={activeUrl}
                  alt={
                    galleryImages.length > 1
                      ? `${product.name} — view ${safeIndex + 1}`
                      : product.name
                  }
                  fill
                  priority
                  placeholder={fallbackDirect ? undefined : "blur"}
                  blurDataURL={SOLID_BLUR_DATA_URL}
                  sizes="(max-width: 1024px) 100vw, 660px"
                  unoptimized={isDirectCdn || fallbackDirect}
                  onError={handleImageError}
                  className="object-cover object-center"
                />
              )}

              {galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveIndex(
                        (safeIndex - 1 + galleryImages.length) %
                          galleryImages.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-[var(--surface)]/90 border border-[var(--line)] text-[var(--ink)] hover:border-[var(--ink)] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setActiveIndex((safeIndex + 1) % galleryImages.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-[var(--surface)]/90 border border-[var(--line)] text-[var(--ink)] hover:border-[var(--ink)] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    ›
                  </button>
                </>
              )}
            </div>

            {galleryImages.length > 1 && (
              <div
                className="flex flex-wrap gap-2.5"
                role="tablist"
                aria-label="Product image thumbnails"
              >
                {galleryImages.map((imgUrl, idx) => {
                  const isActive = idx === safeIndex;
                  const directThumb = Boolean(
                    imgUrl.includes("cloudinary.com") ||
                      imgUrl.includes("ibb.co") ||
                      imgUrl.includes("googleusercontent.com")
                  );
                  return (
                    <button
                      key={imgUrl}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View image ${idx + 1}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`relative w-16 h-20 overflow-hidden border transition-all cursor-pointer ${
                        isActive
                          ? "border-[var(--ink)] ring-1 ring-[var(--ink)]"
                          : "border-[var(--line)] opacity-75 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={imgUrl}
                        alt={`${product.name} thumbnail ${idx + 1}`}
                        fill
                        sizes="64px"
                        unoptimized={directThumb}
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column (40% Desktop) - Product Info */}
          <div className="w-full lg:w-[40%] flex flex-col">
            {/* Category Tag */}
            <div className="mb-3">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 border text-[11px] uppercase tracking-widest font-medium ${catTheme.pillBg} ${catTheme.pillText} ${catTheme.pillBorder}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${catTheme.dot}`} />
                {product.category}
              </span>
            </div>

            {/* Product Name */}
            <h1 className="font-serif text-[30px] sm:text-[36px] text-[var(--ink)] font-normal leading-tight">
              {product.name}
            </h1>

            {/* Price & MRP */}
            <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
              {discountPercent && (
                <span className="text-[16px] text-[#CC0C39] font-medium">
                  -{discountPercent}%
                </span>
              )}
              <p className="text-[20px] sm:text-[22px] text-[var(--accent)] font-medium tracking-tight">
                {formattedPrice}
              </p>
              {formattedMrp && (
                <span className="text-[13px] text-[var(--muted)]">
                  M.R.P:{" "}
                  <span className="line-through">{formattedMrp}</span>
                </span>
              )}
            </div>

            {/* Stock Status */}
            <div className="mt-4 flex items-center gap-2 text-[12px] text-[var(--muted)]">
              <span className={`w-2 h-2 rounded-full inline-block ${stockStatusDot}`} />
              <span>{stockStatusText}</span>
            </div>

            <div className="w-full h-[1px] bg-[var(--line)] my-6" />

            {/* Specs if available */}
            {product.specs && (
              <div className="mb-4">
                <span className="text-[11px] uppercase tracking-wider text-[var(--muted)] block mb-1">
                  Specifications
                </span>
                <p className="text-[13px] text-[var(--ink)] font-normal">
                  {product.specs}
                </p>
              </div>
            )}

            {/* Full Description */}
            {product.description && (
              <div className="mb-8">
                <span className="text-[11px] uppercase tracking-wider text-[var(--muted)] block mb-1.5">
                  Product details
                </span>
                <p className="text-[14px] leading-relaxed text-[var(--muted)] font-normal whitespace-pre-line">
                  {product.description}
                </p>
              </div>
            )}

            {/* Add to Cart or Notify Me CTA */}
            {isOutOfStock ? (
              <button
                type="button"
                onClick={() => setNotifyModalOpen(true)}
                className="w-full h-[48px] text-[14px] font-normal rounded-none flex items-center justify-center gap-2 border border-[var(--ink)] text-[var(--ink)] bg-transparent hover:bg-[var(--ink)] hover:text-[var(--surface)] transition-colors duration-150 select-none cursor-pointer"
              >
                Notify Me
              </button>
            ) : (
              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full h-[48px] text-[14px] font-normal rounded-none flex items-center justify-center gap-2 bg-[var(--ink)] text-[var(--surface)] hover:bg-[var(--accent)] transition-colors duration-150 select-none cursor-pointer"
              >
                <span>{added ? "Added to bag" : "Add to cart"}</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25c-.67 0-1.19-.578-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"
                  />
                </svg>
              </button>
            )}

            {/* Wholesale & Retail Store Notes */}
            <div className="mt-10 pt-6 border-t border-[var(--line)] flex flex-col space-y-3 text-[12px] text-[var(--muted)]">
              <div className="flex items-center gap-2">
                <span className="text-[var(--ink)]">✓</span>
                <span>Available for both retail &amp; wholesale orders</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[var(--ink)]">✓</span>
                <span>Securely packed for safe local &amp; outstation dispatch</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[var(--ink)]">✓</span>
                <span>Direct GST invoice billing from Princess Anabia, Mumbra</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Restock Notification Modal */}
      <OrderModal
        isOpen={notifyModalOpen}
        onClose={() => setNotifyModalOpen(false)}
        mode="restock"
        restockProduct={{ id: product.id, name: product.name }}
        initialNotes={`Interested in: ${product.name} — please call when restocked`}
      />
    </div>
  );
}
