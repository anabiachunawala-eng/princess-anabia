"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import type { Product } from "@/lib/supabase";
import { normalizeCategoryKey } from "@/lib/categoryTheme";
import ProductGrid, { type SortOption } from "./ProductGrid";

interface ShopCatalogProps {
  products: Product[];
}

export default function ShopCatalog({ products }: ShopCatalogProps) {
  const searchParams = useSearchParams();
  const initialSort = (searchParams.get("sort") as SortOption) || "default";
  const initialCategory = normalizeCategoryKey(searchParams.get("category")) || "all";

  const [activeSort, setActiveSort] = useState<SortOption>(initialSort);
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory);

  // Sync sort and category state if user navigates via browser back/forward
  useEffect(() => {
    const s = (searchParams.get("sort") as SortOption) || "default";
    const c = normalizeCategoryKey(searchParams.get("category")) || "all";
    setActiveSort(s);
    setActiveCategory(c);
  }, [searchParams]);

  const updateUrlParam = (key: string, value: string, defaultValue: string) => {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (!value || value === defaultValue) {
        url.searchParams.delete(key);
      } else {
        url.searchParams.set(key, value);
      }
      window.history.replaceState(null, "", url.toString());
    }
  };

  const handleSortChange = (sort: SortOption) => {
    setActiveSort(sort);
    updateUrlParam("sort", sort, "default");
  };

  const handleCategoryChange = (categoryKey: string) => {
    const normalized = normalizeCategoryKey(categoryKey) || "all";
    setActiveCategory(normalized);
    updateUrlParam("category", normalized, "all");
  };

  return (
    <ProductGrid
      products={products}
      activeSort={activeSort}
      onSelectSort={handleSortChange}
      activeCategory={activeCategory}
      onSelectCategory={handleCategoryChange}
    />
  );
}
