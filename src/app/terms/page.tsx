"use client";

import Link from "next/link";
import { useI18nStore } from "@/store/i18n-store";
import { termsOfService } from "@/data/terms-of-service";

export default function TermsPage() {
  const locale = useI18nStore((s) => s.locale);
  const content = termsOfService[locale === "zh" ? "zh" : "en"];

  return (
    <div className="min-h-screen bg-bg">
      <div className="bg-primary text-white py-10">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">{content.title}</h1>
          <p className="text-sm text-blue-200">{content.lastUpdated}</p>
        </div>
      </div>

      <article className="max-w-3xl mx-auto px-4 py-12">
        <p className="text-text-light leading-relaxed mb-10">{content.intro}</p>
        <div className="space-y-10">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-semibold text-text mb-3">
                {section.heading}
              </h2>
              <div className="space-y-3 text-sm text-text-light leading-relaxed">
                {section.paragraphs.map((p, i) => (
                  <p key={`${section.heading}-${i}`}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-12 pt-8 border-t border-border text-xs text-text-light leading-relaxed">
          {locale === "zh"
            ? "本条款为一般性说明，不构成法律意见。具体交易条件以双方书面约定为准。您可就本条款或业务合作咨询专业法律顾问。"
            : "These Terms are general in nature and are not legal advice. Specific transactions are governed by your written agreement with us. Consult qualified counsel for legal questions."}
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/privacy"
            className="text-accent text-sm font-medium hover:underline"
          >
            {locale === "zh" ? "隐私政策" : "Privacy Policy"}
          </Link>
          <Link
            href="/"
            className="text-accent text-sm font-medium hover:underline"
          >
            {locale === "zh" ? "返回首页" : "Back to home"}
          </Link>
        </div>
      </article>
    </div>
  );
}
