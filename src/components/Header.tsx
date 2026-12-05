"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useTranslation } from "@/lib/use-translation";
import { useQuoteStore } from "@/store/quote-store";
import { useI18nStore } from "@/store/i18n-store";
import { Search, ShoppingCart, Globe, Menu, X, Mail, FileDown } from "lucide-react";

export default function Header() {
  const { t } = useTranslation();
  const pathname = usePathname();
  const { locale, setLocale } = useI18nStore();
  const totalItems = useQuoteStore((s) => s.totalItems());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery.trim())}`;
    }
  };

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/products", label: t("nav.products") },
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
  ];

  return (
    <header className="bg-bg-white border-b border-border sticky top-0 z-50">
      {/* Slim Industrial Utility Strip */}
      <div className="bg-primary-dark text-slate-300 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between text-xs tracking-wide">
          <span className="hidden md:inline text-slate-400">
            JIUJIANG HUALING CO., LTD. &nbsp;·&nbsp; RUICHANG, JIANGXI 332200, CHINA
          </span>
          <div className="flex items-center gap-5 ml-auto">
            <a
              href="/Jiujiang_Hualing_Official_Company_Profile_2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <FileDown className="w-3.5 h-3.5 text-accent-light" />
              <span>{locale === "en" ? "Company Profile (PDF)" : "官方英文画册 (PDF)"}</span>
            </a>
            <a
              href="mailto:sales@hualing-diesel.com"
              className="inline-flex items-center gap-1.5 text-white font-medium hover:text-accent-light transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-accent-light" />
              <span>sales@hualing-diesel.com</span>
            </a>
            <button
              onClick={() => setLocale(locale === "en" ? "zh" : "en")}
              className="inline-flex items-center gap-1 text-slate-200 hover:text-accent-light transition-colors cursor-pointer pl-3 border-l border-white/15"
              aria-label={locale === "en" ? "Switch to Chinese" : "切换到英文"}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{locale === "en" ? "中文" : "EN"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="Hualing Home">
            <Image
              src="/logo.png"
              alt="Hualing Logo"
              width={38}
              height={38}
              className="h-9 w-auto object-contain"
              priority
            />
            <div className="hidden sm:block">
              <div className="font-bold text-primary text-base tracking-tight leading-none">
                HUALING
              </div>
              <div className="text-[10px] text-text-light tracking-[0.14em] uppercase mt-1">
                Diesel Fuel Systems
              </div>
            </div>
          </Link>

          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-md lg:max-w-lg mx-4"
            role="search"
          >
            <div className="flex w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("hero.searchPlaceholder")}
                className="flex-1 px-3.5 py-2 bg-bg border border-border rounded-l-md focus:bg-white focus:outline-none focus:border-primary text-sm text-text placeholder:text-slate-400 transition-colors"
                aria-label="Search products"
              />
              <button
                type="submit"
                className="bg-primary hover:bg-primary-light text-white px-4 py-2 rounded-r-md transition-colors cursor-pointer"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors py-1 border-b-2 ${
                    active
                      ? "text-primary border-accent"
                      : "text-slate-600 border-transparent hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/quote"
              className="relative flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-4 py-2 rounded-md transition-colors text-sm font-medium"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>{t("nav.quote")}</span>
              {totalItems > 0 && (
                <span
                  className="bg-primary-dark text-white text-[11px] min-w-[20px] h-5 px-1.5 rounded-sm flex items-center justify-center font-bold"
                  aria-label={`${totalItems} items in quote`}
                >
                  {totalItems}
                </span>
              )}
            </Link>
          </nav>

          <button
            className="lg:hidden p-2 text-text"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <form onSubmit={handleSearch} className="md:hidden pb-3" role="search">
          <div className="flex">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("hero.searchPlaceholder")}
              className="flex-1 px-3 py-2 bg-bg border border-border rounded-l-md focus:bg-white focus:outline-none focus:border-primary text-sm"
              aria-label="Search products"
            />
            <button
              type="submit"
              className="bg-primary text-white px-4 py-2 rounded-r-md"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-bg-white border-t border-border">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-2" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-text hover:text-primary py-2.5 border-b border-border"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/quote"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-accent text-white px-4 py-2.5 rounded-md mt-2 text-sm font-medium"
            >
              <ShoppingCart className="w-4 h-4" />
              {t("nav.quote")} {totalItems > 0 && `(${totalItems})`}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
