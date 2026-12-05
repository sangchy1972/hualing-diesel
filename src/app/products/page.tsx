"use client";

import { Suspense, useState, useMemo } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useTranslation } from "@/lib/use-translation";
import { products, searchProducts, getAllBrands } from "@/data/products";
import { ProductCategory, CATEGORY_LABELS } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import { Search, Filter, X } from "lucide-react";

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-bg flex items-center justify-center">
          <div className="text-text-light">Loading products...</div>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}

function ProductsContent() {
  const { t } = useTranslation();
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const initialCategory = searchParams.get("category") || "";

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory
  );
  const [selectedBrand, setSelectedBrand] = useState<string>("");
  const [showFilters, setShowFilters] = useState(false);

  const brands = getAllBrands();

  const filteredProducts = useMemo(() => {
    let result = searchQuery
      ? searchProducts(searchQuery)
      : [...products];

    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    if (selectedBrand) {
      result = result.filter(
        (p) =>
          p.application.toLowerCase().includes(selectedBrand.toLowerCase()) ||
          p.engineModel.toLowerCase().includes(selectedBrand.toLowerCase())
      );
    }

    return result;
  }, [searchQuery, selectedCategory, selectedBrand]);

  const categories: { id: string; label: string }[] = [
    { id: "", label: t("products.filterAll") },
    ...Object.entries(CATEGORY_LABELS)
      .filter(([id]) => products.some((p) => p.category === id))
      .map(([id, labels]) => ({
        id,
        label: labels.en,
      })),
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Page Header with Industrial Factory Backdrop */}
      <div className="relative bg-primary-dark text-white py-12 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/factory/hero-factory-line.jpg"
            alt="Diesel fuel injection pump catalog"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#050E1A]/84" aria-hidden="true" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400 mb-2">
            OEM CROSS-REFERENCE CATALOG
          </div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">
            {t("products.title")}
          </h1>
          <p className="text-slate-300 text-sm md:text-base">{t("products.subtitle")}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Search & Filter Bar */}
        <div className="bg-bg-white rounded-md border border-border p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-light" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("hero.searchPlaceholder")}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-text-light hover:text-text" />
                </button>
              )}
            </div>

            {/* Mobile filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 px-4 py-2.5 border border-border rounded-lg text-sm"
            >
              <Filter className="w-4 h-4" />
              {t("products.filters")}
            </button>

            {/* Desktop filters */}
            <div className="hidden md:flex gap-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:border-primary bg-white"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="px-4 py-2.5 border border-border rounded-lg text-sm focus:outline-none focus:border-primary bg-white"
              >
                <option value="">{t("products.filterBrand")}</option>
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile filters */}
          {showFilters && (
            <div className="md:hidden mt-4 flex flex-col gap-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2.5 border border-border rounded-lg text-sm"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="px-4 py-2.5 border border-border rounded-lg text-sm"
              >
                <option value="">{t("products.filterBrand")}</option>
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-text-light">
            {t("products.showing")} {filteredProducts.length} {t("products.of")} {products.length} {t("products.productsCount")}
          </p>
          {(selectedCategory || selectedBrand || searchQuery) && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("");
                setSelectedBrand("");
              }}
              className="text-sm text-accent hover:underline"
            >
              {t("products.clearAllFilters")}
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-bg-white rounded-xl border border-border">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-300" />
            </div>
            <h3 className="text-lg font-medium text-text mb-1">
              {t("products.noResults")}
            </h3>
            <p className="text-sm text-text-light">
              {t("products.tryAdjusting")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
