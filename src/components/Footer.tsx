"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "@/lib/use-translation";
import { Mail, Phone, MapPin, FileDown } from "lucide-react";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-bg-dark text-text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white p-1.5 rounded-sm">
                <Image
                  src="/logo.png"
                  alt="Hualing Logo"
                  width={32}
                  height={32}
                  className="h-7 w-auto object-contain"
                />
              </div>
              <div>
                <div className="font-bold text-base tracking-tight text-white">HUALING</div>
                <div className="text-[10px] text-slate-400 tracking-[0.14em] uppercase">
                  Diesel Fuel Systems
                </div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              {t("footer.description")}
            </p>
            <a
              href="/Jiujiang_Hualing_Official_Company_Profile_2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-medium text-accent-light hover:text-white transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" />
              Official Company Profile (PDF)
            </a>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300 mb-4">
              {t("footer.quickLinks")}
            </h3>
            <nav className="flex flex-col gap-2.5" aria-label="Footer navigation">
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
                  className="text-sm text-slate-400 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300 mb-4">
              {t("footer.contactInfo")}
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2.5 text-sm text-white">
                <Mail className="w-4 h-4 text-accent-light shrink-0" aria-hidden="true" />
                <a
                  href="mailto:sales@hualing-diesel.com"
                  className="hover:text-accent-light transition-colors font-medium"
                >
                  sales@hualing-diesel.com
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-slate-400">
                <Phone className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                <span>+86 138-7927-9718</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-slate-400">
                <MapPin className="w-4 h-4 text-slate-500 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{t("footer.address")}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300 mb-4">
              {t("footer.getQuote") || "Get a Quote"}
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              {t("footer.getQuoteDesc")}
            </p>
            <Link
              href="/contact"
              className="inline-block bg-accent hover:bg-accent-dark text-white px-5 py-2.5 rounded-md text-sm font-medium transition-colors"
            >
              {t("nav.contact")}
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} Jiujiang Hualing Co., Ltd.{" "}
            {t("footer.rights")}
          </p>
          <div className="flex flex-wrap gap-5 justify-center sm:justify-end">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
