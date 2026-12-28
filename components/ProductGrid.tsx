"use client";

import { useState, useMemo } from "react";
import type { Product } from "@/lib/supabase";
import {
  getCategoryTheme,
  normalizeCategoryKey,
  formatCategoryLabel,
} from "@/lib/categoryTheme";
import ProductCard from "./ProductCard";

export type SortOption = "default" | "price-asc" | "price-desc" | "newest" | "name-az";

export const SORT_OPTIONS: { label: string; value: SortOption }[] = [
  { label: "Featured", value: "default" },
  { label: "Price: Low → High", value: "price-asc" },
  { label: "Price: High → Low", value: "price-desc" },
  { label: "Newest", value: "newest" },
  { label: "Name A–Z", value: "name-az" },
];

interface CategoryGroup {
  key: string;
  label: string;
  count: number;
}

interface ProductGridProps {
  products: Product[];
  activeSort?: SortOption;
  onSelectSort?: (sort: SortOption) => void;
  activeCategory?: string;
  onSelectCategory?: (categoryKey: string) => void;
  pageSize?: number;
}

function parsePrice(price: string | number): number {
  if (typeof price === "number") return price;
  return parseInt(price.replace(/[^\d]/g, ""), 10) || 0;
}

export default function ProductGrid({
  products,
  activeSort = "default",
  onSelectSort,
  activeCategory = "all",
  onSelectCategory,
  pageSize = 6,
}: ProductGridProps) {
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [prevSort, setPrevSort] = useState(activeSort);
  const [prevCategory, setPrevCategory] = useState(activeCategory);

  // Reset pagination cleanly when sort or category changes
  if (prevSort !== activeSort || prevCategory !== activeCategory) {
    setPrevSort(activeSort);
    setPrevCategory(activeCategory);
    setVisibleCount(pageSize);
  }

  // Dynamically derive unique categories from existing products (merges case variants like "care" & "Care")
  const categories = useMemo<CategoryGroup[]>(() => {
    const map = new Map<string, CategoryGroup>();

    for (const product of products) {
      const raw = (product.category ?? "").trim().replace(/\s+/g, " ");
      const key = normalizeCategoryKey(raw);
      if (!key) continue;

      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
        // Prefer mixed/capitalized label over all-lowercase variant
        if (existing.label === existing.label.toLowerCase() && raw !== raw.toLowerCase()) {
          existing.label = formatCategoryLabel(raw);
        }
      } else {
        map.set(key, {
          key,
          label: formatCategoryLabel(raw),
          count: 1,
        });
      }
    }

    return Array.from(map.values()).sort((a, b) => a.label.localeCompare(b.label));
  }, [products]);

  const normalizedActiveCategory = normalizeCategoryKey(activeCategory) || "all";

  const processedProducts = useMemo(() => {
    const filtered =
      normalizedActiveCategory === "all"
        ? [...products]
        : products.filter(
            (p) => normalizeCategoryKey(p.category) === normalizedActiveCategory
          );

    switch (activeSort) {
      case "price-asc":
        filtered.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
        break;
      case "price-desc":
        filtered.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
        break;
      case "newest":
        filtered.sort((a, b) => {
          const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
          const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
          return dateB - dateA;
        });
        break;
      case "name-az":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return filtered;
  }, [products, activeSort, normalizedActiveCategory]);

  if (products.length === 0) {
    return (
      <div className="py-20 text-center text-[var(--muted)] text-[14px]">
        No products available right now.
      </div>
    );
  }

  const activeCategoryLabel =
    normalizedActiveCategory === "all"
      ? null
      : categories.find((c) => c.key === normalizedActiveCategory)?.label ??
        formatCategoryLabel(activeCategory);

  const visibleProducts = processedProducts.slice(0, visibleCount);
  const hasMore = visibleCount < processedProducts.length;

  return (
    <section className="max-w-6xl w-full mx-auto px-4 sm:px-6 pt-8 pb-24">
      {/* Dynamic Category Filter Bar (auto-updates as new categories are added) */}
      {onSelectCategory && categories.length > 0 && (
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="mb-6 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={normalizedActiveCategory === "all"}
            onClick={() => onSelectCategory("all")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] border rounded-none transition-colors duration-150 cursor-pointer select-none ${
              normalizedActiveCategory === "all"
                ? "bg-[var(--ink)] text-[var(--surface)] border-[var(--ink)]"
                : "bg-[var(--surface)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            }`}
          >
            <span>All</span>
            <span
              className={`text-[11px] ${
                normalizedActiveCategory === "all"
                  ? "text-[var(--surface)]/75"
                  : "text-[var(--muted)]"
              }`}
            >
              {products.length}
            </span>
          </button>

          {categories.map((cat) => {
            const isActive = normalizedActiveCategory === cat.key;
            const theme = getCategoryTheme(cat.key);
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(cat.key)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] border rounded-none transition-colors duration-150 cursor-pointer select-none ${
                  isActive
                    ? "bg-[var(--ink)] text-[var(--surface)] border-[var(--ink)]"
                    : "bg-[var(--surface)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-1.5 h-1.5 rounded-full ${
                    isActive ? "bg-[var(--surface)]" : theme.dot
                  }`}
                />
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] ${
                    isActive ? "text-[var(--surface)]/75" : "text-[var(--muted)]"
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Inline Piece Count & Minimal Sort Selector */}
      <div className="mb-10 pb-4 border-b border-[var(--line)] flex flex-wrap items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 text-[12px] text-[var(--muted)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          Showing {visibleProducts.length} of {processedProducts.length}{" "}
          {processedProducts.length === 1 ? "piece" : "pieces"}
          {activeCategoryLabel ? ` in ${activeCategoryLabel}` : ""}
        </span>

        {onSelectSort && (
          <div className="flex items-center gap-2.5">
            <label
              htmlFor="catalog-sort"
              className="text-[11px] uppercase tracking-wider text-[var(--muted)]"
            >
              Sort
            </label>
            <select
              id="catalog-sort"
              value={activeSort}
              onChange={(e) => onSelectSort(e.target.value as SortOption)}
              className="h-8 px-3 bg-[var(--surface)] border border-[var(--line)] text-[13px] text-[var(--ink)] focus:outline-none focus:border-[var(--accent)] rounded-none cursor-pointer appearance-none pr-8 transition-colors duration-100"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2378716C' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "right 8px center",
              }}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Empty state for invalid/removed category URL param */}
      {processedProducts.length === 0 ? (
        <div className="py-16 text-center space-y-4">
          <p className="text-[var(--muted)] text-[14px]">
            No products found in {activeCategoryLabel || "this category"}.
          </p>
          {onSelectCategory && (
            <button
              type="button"
              onClick={() => onSelectCategory("all")}
              className="px-6 py-2.5 bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] text-[13px] rounded-none hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
            >
              Show all products
            </button>
          )}
        </div>
      ) : (
        <>
          {/* Spacious 2-Column Gallery Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-14">
            {visibleProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                mrp={product.mrp}
                mrp_in_paise={product.mrp_in_paise}
                category={product.category}
                image_url={product.image_url}
                specs={product.specs}
                description={product.description}
                stock={product.stock}
                index={index}
              />
            ))}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="mt-16 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + pageSize)}
                className="px-8 py-3 bg-[var(--surface)] border border-[var(--line)] text-[var(--ink)] text-[13px] rounded-none hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-150 cursor-pointer select-none"
              >
                Load more
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
