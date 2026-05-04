"use client";

import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "@/lib/use-translation";
import { products, searchProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import {
  Search,
  Shield,
  DollarSign,
  Globe,
  HeadphonesIcon,
  ChevronRight,
  Fuel,
  Cog,
  Zap,
} from "lucide-react";

export default function HomePage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<typeof products | null>(
    null
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const results = searchProducts(searchQuery.trim());
      setSearchResults(results);
    } else {
      setSearchResults(null);
    }
  };

  const featuredProducts = products.slice(0, 8);

  const categories = [
    {
      id: "fuel-pump",
      name: t("categories.fuel-pump"),
      icon: Fuel,
      count: products.filter((p) => p.category === "fuel-pump").length,
      description: "VE series fuel pumps for various diesel engines",
    },
    {
      id: "fuel-injection-pump",
      name: t("categories.fuel-injection-pump"),
      icon: Cog,
      count: products.filter((p) => p.category === "fuel-injection-pump").length,
      description: "High-precision fuel injection pump assemblies",
    },
    {
      id: "high-pressure-pump",
      name: t("categories.high-pressure-pump"),
      icon: Zap,
      count: products.filter((p) => p.category === "high-pressure-pump").length,
      description: "High pressure common rail pump components",
    },
    {
      id: "components",
      name: t("categories.components"),
      icon: Cog,
      count: products.filter((p) => p.category === "components").length,
      description: "Plungers, nozzles, delivery valves and more",
    },
  ];

  const stats = [
    { value: "5+", label: t("hero.stats.years") },
    { value: "47+", label: t("hero.stats.products") },
    { value: "30+", label: t("hero.stats.countries") },
    { value: "98%", label: t("hero.stats.satisfaction") },
  ];

  const whyUsItems = [
    {
      icon: Shield,
      title: t("whyUs.quality"),
      desc: t("whyUs.qualityDesc"),
    },
    {
      icon: DollarSign,
      title: t("whyUs.price"),
      desc: t("whyUs.priceDesc"),
    },
    {
      icon: Globe,
      title: t("whyUs.export"),
      desc: t("whyUs.exportDesc"),
    },
    {
      icon: HeadphonesIcon,
      title: t("whyUs.support"),
      desc: t("whyUs.supportDesc"),
    },
  ];

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Jiujiang Hualing Co., Ltd.",
            description:
              "Professional manufacturer of diesel fuel pumps, fuel injection pumps, and components.",
            url: "https://www.hualing-diesel.com",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Jiujiang",
              addressRegion: "Jiangxi",
              addressCountry: "CN",
            },
            foundingDate: "2020",
          }),
        }}
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary-light to-primary-dark overflow-hidden" aria-label="Hero">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 lg:py-32">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
              {t("hero.title")}
            </h1>
            <p className="text-lg md:text-xl text-blue-200 mb-8">
              {t("hero.subtitle")}
            </p>

            <form onSubmit={handleSearch} className="mb-8" role="search">
              <div className="flex max-w-2xl shadow-lg">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("hero.searchPlaceholder")}
                  className="flex-1 px-5 py-3.5 bg-white rounded-l-xl text-text focus:outline-none focus:ring-2 focus:ring-primary/20 text-base"
                  aria-label="Search products by OEM number"
                />
                <button
                  type="submit"
                  className="bg-accent hover:bg-accent-dark text-white px-6 py-3.5 rounded-r-xl transition-colors font-medium flex items-center gap-2"
                >
                  <Search className="w-5 h-5" />
                  <span className="hidden sm:inline">
                    {t("hero.searchButton")}
                  </span>
                </button>
              </div>
            </form>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center bg-white/10 backdrop-blur-sm rounded-lg py-3 px-2"
                >
                  <div className="text-2xl md:text-3xl font-bold text-accent-light">
                    {stat.value}
                  </div>
                  <div className="text-xs md:text-sm text-blue-200">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Search Results Overlay */}
      {searchResults !== null && (
        <section className="bg-bg-white py-8 border-b border-border" aria-label="Search results">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-text">
                {t("products.searchResults")} ({searchResults.length})
              </h2>
              <button
                onClick={() => setSearchResults(null)}
                className="text-sm text-accent hover:underline"
              >
                {t("common.clear") || "Clear"}
              </button>
            </div>
            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {searchResults.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <p className="text-text-light">{t("products.noResults")}</p>
            )}
          </div>
        </section>
      )}

      {/* Product Categories */}
      <section className="py-16 bg-bg-white" aria-label="Product categories">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-text mb-2">
              {t("categories.title")}
            </h2>
            <p className="text-text-light">{t("categories.subtitle")}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.id}`}
                  className="group bg-bg rounded-xl border border-border p-6 hover:shadow-lg hover:border-primary/30 transition-all"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-text mb-1">{cat.name}</h3>
                  <p className="text-sm text-text-light mb-3">
                    {cat.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-text-light">
                      {cat.count} {t("home.categoryProducts")}
                    </span>
                    <ChevronRight className="w-4 h-4 text-text-light group-hover:text-primary group-hover:translate-x-1 transition-all" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-bg" aria-label="Featured products">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-text">
                {t("home.featuredProducts") || "Featured Products"}
              </h2>
              <p className="text-text-light mt-1">
                {t("home.featuredProductsDesc") || "Browse our most popular diesel fuel system components"}
              </p>
            </div>
            <Link
              href="/products"
              className="hidden sm:flex items-center gap-1 text-accent hover:text-accent-dark font-medium text-sm transition-colors"
            >
              {t("common.viewAll")}
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="sm:hidden text-center mt-8">
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-accent hover:text-accent-dark font-medium text-sm"
            >
              {t("common.viewAll")}
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-bg-white" aria-label="Why choose us">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-text mb-2">
              {t("whyUs.title")}
            </h2>
            <p className="text-text-light">{t("whyUs.subtitle")}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUsItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="text-center p-6 rounded-xl hover:shadow-md transition-shadow"
                >
                  <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-text mb-2">{item.title}</h3>
                  <p className="text-sm text-text-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-light" aria-label="Call to action">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            {t("home.ctaTitle") || "Ready to Source Diesel Fuel System Components?"}
          </h2>
          <p className="text-blue-200 mb-8 max-w-2xl mx-auto">
            {t("home.ctaDesc") || "Send us your OEM numbers and get a competitive quote within 24 hours. Our engineering team is ready to help you find the right parts."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-accent hover:bg-accent-dark text-white px-8 py-3 rounded-lg font-medium transition-colors"
            >
              {t("home.ctaBrowse") || "Browse Products"}
            </Link>
            <Link
              href="/contact"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/30 px-8 py-3 rounded-lg font-medium transition-colors"
            >
              {t("home.ctaContact") || "Contact Sales Team"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
