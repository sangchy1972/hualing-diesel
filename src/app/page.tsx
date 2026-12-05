"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useTranslation } from "@/lib/use-translation";
import { products, searchProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { Search, ArrowRight, FileDown, X } from "lucide-react";

const FLAGSHIP_IDS = ["38", "33", "36", "47", "7", "10", "11", "12"];
const QUICK_OEM_CHIPS = ["0460 414 114", "0460 416 065", "4JG2", "C240", "1DZ-II", "S6S"];
const BRAND_QUICK_LINKS = [
  { label: "Bosch-Type VE", query: "VE" },
  { label: "Isuzu", query: "Isuzu" },
  { label: "Toyota Forklift", query: "Toyota" },
  { label: "Mitsubishi", query: "Mitsubishi" },
  { label: "Yanmar", query: "4D94" },
  { label: "IVECO / New Holland", query: "IVECO" },
  { label: "Volvo Penta", query: "VOLVO" },
  { label: "Xinchai / Quanchai", query: "Xinchai" },
];

export default function HomePage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<typeof products | null>(null);

  const runSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      setSearchResults(searchProducts(query.trim()));
    } else {
      setSearchResults(null);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch(searchQuery);
  };

  // Curated flagship high-res products (avoids low-res / placeholder images on homepage)
  const featuredProducts = FLAGSHIP_IDS.map((id) =>
    products.find((p) => p.id === id)
  ).filter((p): p is (typeof products)[number] => Boolean(p));

  const stats = [
    { value: "2020", label: t("hero.stats.years") },
    { value: `${products.length}+`, label: t("hero.stats.products") },
    { value: "100%", label: t("hero.stats.countries") },
    { value: "12 Mo", label: t("hero.stats.satisfaction") },
  ];

  const facilityCards = [
    {
      image: "/images/factory/cnc-manufacturing.jpg",
      tag: t("home.fac1Tag"),
      title: t("home.fac1Title"),
      desc: t("home.fac1Desc"),
    },
    {
      image: "/images/factory/test-bench.jpg",
      tag: t("home.fac2Tag"),
      title: t("home.fac2Title"),
      desc: t("home.fac2Desc"),
    },
    {
      image: "/images/factory/export-warehouse.jpg",
      tag: t("home.fac3Tag"),
      title: t("home.fac3Title"),
      desc: t("home.fac3Desc"),
    },
  ];

  const whyUsItems = [
    { num: "01", title: t("whyUs.quality"), desc: t("whyUs.qualityDesc") },
    { num: "02", title: t("whyUs.price"), desc: t("whyUs.priceDesc") },
    { num: "03", title: t("whyUs.export"), desc: t("whyUs.exportDesc") },
    { num: "04", title: t("whyUs.support"), desc: t("whyUs.supportDesc") },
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
              "Direct manufacturer of VE rotary diesel fuel injection pumps and industrial diesel pump assemblies in Ruichang, Jiujiang, China.",
            url: "https://www.hualing-diesel.com",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Ruichang, Jiujiang",
              addressRegion: "Jiangxi",
              postalCode: "332200",
              addressCountry: "CN",
            },
            foundingDate: "2020",
          }),
        }}
      />

      {/* Full-Bleed Industrial Factory Line Hero */}
      <section
        className="relative bg-primary-dark overflow-hidden border-b border-white/10"
        aria-label="Hero"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/factory/hero-factory-line.jpg"
            alt="Jiujiang Hualing diesel fuel injection pump assembly production line"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center lg:object-right"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#050E1A]/95 via-[#09192D]/82 to-[#09192D]/30"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#050E1A]/90 via-transparent to-[#050E1A]/30"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-12 md:pt-24 md:pb-16 lg:pt-28 lg:pb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-400 mb-4">
              <span className="w-6 h-[2px] bg-accent inline-block" aria-hidden="true" />
              <span>{t("hero.eyebrow")}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-white leading-[1.12] tracking-tight mb-5">
              {t("hero.title")}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-xl">
              {t("hero.subtitle")}
            </p>

            {/* Precision OEM Search Bar */}
            <form onSubmit={handleSearch} className="mb-4" role="search">
              <div className="flex max-w-xl shadow-xl">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("hero.searchPlaceholder")}
                  className="flex-1 px-4 py-3.5 bg-white rounded-l-md text-text text-sm sm:text-base focus:outline-none placeholder:text-slate-400"
                  aria-label="Search products by OEM number"
                />
                <button
                  type="submit"
                  className="bg-accent hover:bg-accent-dark text-white px-6 py-3.5 rounded-r-md transition-colors font-semibold text-sm flex items-center gap-2 cursor-pointer shrink-0"
                >
                  <Search className="w-4 h-4" />
                  <span>{t("hero.searchButton")}</span>
                </button>
              </div>
            </form>

            {/* Quick OEM Example Chips */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <span className="text-slate-400 mr-1">{t("hero.quickSearch")}</span>
              {QUICK_OEM_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => runSearch(chip)}
                  className="font-mono text-[11px] px-2.5 py-1 bg-white/10 hover:bg-white/20 text-slate-100 border border-white/15 rounded-sm transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Architectural Bottom Metrics Strip */}
          <div className="mt-12 lg:mt-16 pt-6 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="border-l-2 border-accent/80 pl-4">
                <div className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-300 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Inline Search Results */}
      {searchResults !== null && (
        <section className="bg-bg-white py-10 border-b border-border" aria-label="Search results">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-text">
                {t("products.searchResults")} ({searchResults.length})
              </h2>
              <button
                onClick={() => {
                  setSearchResults(null);
                  setSearchQuery("");
                }}
                className="inline-flex items-center gap-1 text-sm text-accent hover:text-accent-dark font-medium cursor-pointer"
              >
                <X className="w-4 h-4" />
                {t("common.clear")}
              </button>
            </div>
            {searchResults.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {searchResults.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <p className="text-text-light text-sm">{t("products.noResults")}</p>
            )}
          </div>
        </section>
      )}

      {/* Brand & Application Filter Ribbon */}
      <section className="bg-bg-white border-b border-border py-5" aria-label="Engine applications">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500">
            OEM COMPATIBILITY
          </span>
          <div className="flex flex-wrap gap-2">
            {BRAND_QUICK_LINKS.map((item) => (
              <Link
                key={item.label}
                href={`/products?search=${encodeURIComponent(item.query)}`}
                className="text-xs font-medium text-slate-700 bg-bg hover:bg-primary hover:text-white border border-border hover:border-primary px-3 py-1.5 rounded-sm transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Real Industrial Facility Showcase (Assembly, Calibration Lab, Export Dispatch) */}
      <section className="py-16 lg:py-20 bg-bg-white" aria-label="Manufacturing capabilities">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-accent mb-2">
                {t("home.facilityKicker")}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-text tracking-tight">
                {t("home.facilityTitle")}
              </h2>
            </div>
            <p className="text-sm text-text-light max-w-md leading-relaxed">
              {t("home.facilitySubtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {facilityCards.map((card) => (
              <div
                key={card.title}
                className="group bg-bg-white border border-border rounded-md overflow-hidden hover:border-primary/35 hover:shadow-md transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-accent mb-1.5">
                    {card.tag}
                  </div>
                  <h3 className="text-base font-bold text-text mb-2">{card.title}</h3>
                  <p className="text-sm text-text-light leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Flagship Products */}
      <section className="py-16 lg:py-20 bg-bg border-y border-border" aria-label="Featured products">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-accent mb-2">
                {t("home.featuredKicker")}
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-text tracking-tight">
                {t("home.featuredProducts")}
              </h2>
              <p className="text-sm text-text-light mt-1.5">
                {t("home.featuredProductsDesc")}
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-accent transition-colors shrink-0"
            >
              <span>
                {t("common.viewAll")} ({products.length}+)
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Architectural Numbered Standards Grid (No generic icon circles) */}
      <section className="py-16 lg:py-20 bg-bg-white" aria-label="Manufacturing standards">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-accent mb-2">
              {t("whyUs.kicker")}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-text tracking-tight mb-2">
              {t("whyUs.title")}
            </h2>
            <p className="text-sm text-text-light leading-relaxed">{t("whyUs.subtitle")}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUsItems.map((item) => (
              <div
                key={item.num}
                className="border-t-2 border-primary pt-5 pr-2"
              >
                <div className="font-mono text-xs font-bold text-accent tracking-wider mb-3">
                  {item.num}
                </div>
                <h3 className="font-bold text-text text-base mb-2">{item.title}</h3>
                <p className="text-sm text-text-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Bleed Export Warehouse CTA Banner */}
      <section className="relative bg-primary-dark overflow-hidden" aria-label="Call to action">
        <div className="absolute inset-0">
          <Image
            src="/images/factory/export-warehouse.jpg"
            alt="Export packaging and global shipping warehouse"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-[#061224]/82"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4">
              {t("home.ctaTitle")}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8">
              {t("home.ctaDesc")}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-md text-sm font-semibold transition-colors"
              >
                <span>{t("home.ctaBrowse")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="/Jiujiang_Hualing_Official_Company_Profile_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 px-6 py-3 rounded-md text-sm font-semibold transition-colors"
              >
                <FileDown className="w-4 h-4" />
                <span>{t("home.ctaContact")}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
