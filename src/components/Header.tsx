"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useTranslation } from "@/lib/use-translation";
import { useQuoteStore } from "@/store/quote-store";
import { useI18nStore } from "@/store/i18n-store";
import { Search, ShoppingCart, Globe, Menu, X } from "lucide-react";

export default function Header() {
  const { t } = useTranslation();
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
    <header className="bg-bg-white shadow-md sticky top-0 z-50">
      <div className="bg-primary text-text-white">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between text-sm">
          <span className="hidden sm:inline">
            Jiujiang Hualing — Professional Diesel Fuel System Manufacturer
          </span>
          <div className="flex items-center gap-4 ml-auto">
            <a
              href="mailto:sales@hualing-diesel.com"
              className="hover:text-accent-light transition-colors"
            >
              sales@hualing-diesel.com
            </a>
            <button
              onClick={() => setLocale(locale === "en" ? "zh" : "en")}
              className="flex items-center gap-1 hover:text-accent-light transition-colors"
              aria-label={locale === "en" ? "Switch to Chinese" : "切换到英文"}
            >
              <Globe className="w-4 h-4" />
              {locale === "en" ? "中文" : "English"}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="Hualing Home">
            <Image
              src="/logo.png"
              alt="Hualing Logo"
              width={40}
              height={40}
              className="h-10 w-auto object-contain"
              priority
            />
            <div className="hidden sm:block">
              <div className="font-bold text-primary text-lg leading-tight">
                HUALING
              </div>
              <div className="text-[10px] text-text-light tracking-wider uppercase">
                Diesel Fuel Systems
              </div>
            </div>
          </Link>

          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 max-w-xl mx-8"
            role="search"
          >
            <div className="flex w-full shadow-md">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("hero.searchPlaceholder")}
                className="flex-1 px-4 py-2.5 bg-white border border-gray-300 rounded-l-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm"
                aria-label="Search products"
              />
              <button
                type="submit"
                className="bg-accent hover:bg-accent-dark text-white px-5 py-2.5 rounded-r-lg transition-colors"
                aria-label="Search"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-text hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/quote"
              className="relative flex items-center gap-1.5 bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-light transition-colors text-sm font-medium"
            >
              <ShoppingCart className="w-4 h-4" />
              {t("nav.quote")}
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold" aria-label={`${totalItems} items in quote`}>
                  {totalItems}
                </span>
              )}
            </Link>
          </nav>

          <button
            className="lg:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-text" />
            ) : (
              <Menu className="w-6 h-6 text-text" />
            )}
          </button>
        </div>

        <form onSubmit={handleSearch} className="md:hidden pb-3" role="search">
          <div className="flex shadow-md">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("hero.searchPlaceholder")}
              className="flex-1 px-3 py-2.5 bg-white border border-gray-300 rounded-l-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm"
              aria-label="Search products"
            />
            <button
              type="submit"
              className="bg-accent hover:bg-accent-dark text-white px-4 py-2.5 rounded-r-lg"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-bg-white border-t border-border">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-3" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-text hover:text-primary py-2 border-b border-border"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/quote"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-primary text-white px-4 py-2.5 rounded-lg mt-2"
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
