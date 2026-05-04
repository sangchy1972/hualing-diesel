"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "@/lib/use-translation";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-bg-dark text-text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="Hualing Logo"
                width={40}
                height={40}
                className="h-10 w-auto object-contain brightness-0 invert"
              />
              <div>
                <div className="font-bold text-lg">HUALING</div>
                <div className="text-xs text-gray-400 tracking-wider uppercase">
                  Diesel Fuel Systems
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              {t("footer.description")}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-4">
              {t("footer.quickLinks")}
            </h3>
            <nav className="flex flex-col gap-2" aria-label="Footer navigation">
              {[
                { href: "/", label: t("nav.home") },
                { href: "/products", label: t("nav.products") },
                { href: "/about", label: t("nav.about") },
                { href: "/contact", label: t("nav.contact") },
                { href: "/quote", label: t("nav.quote") },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-4">
              {t("footer.contactInfo")}
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{t("footer.address")}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                <a
                  href="mailto:sales@hualing-diesel.com"
                  className="hover:text-accent transition-colors"
                >
                  sales@hualing-diesel.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>+86 138-7927-9718</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-base mb-4">
              {t("footer.getQuote") || "Get a Quote"}
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              {t("footer.getQuoteDesc") || "Looking for diesel fuel system components? Send us your OEM numbers and get a competitive quote within 24 hours."}
            </p>
            <Link
              href="/contact"
              className="inline-block bg-accent hover:bg-accent-dark text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
            >
              {t("nav.contact")}
            </Link>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-700 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Jiujiang Hualing Co., Ltd.{" "}
            {t("footer.rights")}
          </p>
          <div className="flex flex-wrap gap-4 justify-center sm:justify-end">
            <Link href="/privacy" className="hover:text-gray-300 transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link href="/terms" className="hover:text-gray-300 transition-colors">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
