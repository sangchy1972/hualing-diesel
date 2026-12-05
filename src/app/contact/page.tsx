"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useTranslation } from "@/lib/use-translation";
import { inquiryMailtoHref } from "@/lib/mailto";
import { postInquiry } from "@/lib/submit-inquiry";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  FileDown,
} from "lucide-react";

export default function ContactPage() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [quickSending, setQuickSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    whatsapp: "",
    subject: "",
    message: "",
  });

  const subjectOptions = [
    { value: "", label: t("contact.selectSubject") },
    { value: "Product Inquiry", label: t("contact.subjectProductInquiry") },
    { value: "Quote Request", label: t("contact.subjectQuoteRequest") },
    { value: "Technical Support", label: t("contact.subjectTechnicalSupport") },
    { value: "Partnership", label: t("contact.subjectPartnership") },
    { value: "Other", label: t("contact.subjectOther") },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendError(null);
    const subject = formData.subject || "General Inquiry";
    const body = `
Name: ${formData.name}
Company: ${formData.company}
Email: ${formData.email}
WhatsApp: ${formData.whatsapp}

${formData.message}
    `.trim();

    setSending(true);
    const result = await postInquiry({
      kind: "contact",
      ...formData,
      subject,
    });
    setSending(false);

    if (result.ok) {
      setSubmitted(true);
      return;
    }
    if (result.code === "EMAIL_NOT_CONFIGURED") {
      window.location.href = inquiryMailtoHref(subject, body);
      setSubmitted(true);
      return;
    }
    setSendError(t("contact.sendFailed"));
  };

  const handleQuickQuote = async () => {
    setSendError(null);
    setQuickSending(true);
    const result = await postInquiry({ kind: "quick" });
    setQuickSending(false);

    if (result.ok) {
      setSubmitted(true);
      return;
    }
    if (result.code === "EMAIL_NOT_CONFIGURED") {
      window.location.href = inquiryMailtoHref();
      setSubmitted(true);
      return;
    }
    setSendError(t("contact.sendFailed"));
  };

  const heroBanner = (
    <section className="relative bg-primary-dark text-white overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/factory/export-warehouse.jpg"
          alt="Hualing export logistics and sales support"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#050E1A]/82" aria-hidden="true" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-18">
        <div className="max-w-3xl">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-amber-400 mb-3">
            DIRECT FACTORY EXPORT DESK
          </div>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
            {t("contact.title")}
          </h1>
          <p className="text-base md:text-lg text-slate-300">{t("contact.subtitle")}</p>
        </div>
      </div>
    </section>
  );

  if (submitted) {
    return (
      <div className="min-h-screen bg-bg">
        {heroBanner}
        <div className="max-w-lg mx-auto px-4 py-20 text-center">
          <div className="w-16 h-16 bg-success/10 rounded-md flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-9 h-9 text-success" />
          </div>
          <h2 className="text-2xl font-bold text-text mb-3">
            {t("contact.submitted")}
          </h2>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setSendError(null);
              setFormData({
                name: "",
                company: "",
                email: "",
                whatsapp: "",
                subject: "",
                message: "",
              });
            }}
            className="text-accent hover:underline text-sm block mx-auto mb-6 cursor-pointer"
          >
            {t("contact.sendAnother")}
          </button>
          <Link href="/" className="text-primary text-sm font-medium hover:underline">
            {t("common.home")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      {heroBanner}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-bg-white rounded-md border border-border p-6 md:p-8">
              <h2 className="text-xl font-bold text-text mb-6">
                {t("contact.formTitle")}
              </h2>
              {sendError && (
                <p className="text-sm text-red-600 mb-4" role="alert">
                  {sendError}
                </p>
              )}
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    {t("contact.name")} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-border rounded-md text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    {t("contact.company")} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-border rounded-md text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    {t("contact.email")} *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-border rounded-md text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    {t("contact.whatsapp")}
                  </label>
                  <input
                    type="text"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-border rounded-md text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    {t("contact.subject")}
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-border rounded-md text-sm focus:outline-none focus:border-primary bg-white"
                  >
                    {subjectOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    {t("contact.message")} *
                  </label>
                  <textarea
                    rows={6}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder={t("contact.messagePlaceholder")}
                    className="w-full px-3.5 py-2.5 border border-border rounded-md text-sm focus:outline-none focus:border-primary resize-none"
                  />
                </div>
                <div className="md:col-span-2 pt-2">
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark disabled:opacity-60 text-white py-3 px-8 rounded-md text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    {sending ? t("contact.sending") : t("contact.submit")}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Contact Info (Email First, Clean No-Unregistered-WhatsApp) */}
          <div className="space-y-6">
            <div className="bg-bg-white rounded-md border border-border p-6">
              <h3 className="text-base font-bold text-text mb-4">
                {t("contact.officeTitle")}
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t("contact.emailLabel")}
                    </div>
                    <a
                      href="mailto:sales@hualing-diesel.com"
                      className="text-sm font-semibold text-primary hover:text-accent transition-colors"
                    >
                      sales@hualing-diesel.com
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t("contact.phoneLabel")}
                    </div>
                    <div className="text-sm text-text">+86 138-7927-9718</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t("contact.addressLabel")}
                    </div>
                    <div className="text-sm text-text-light">{t("contact.address")}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t("contact.hoursTitle")}
                    </div>
                    <div className="text-sm text-text-light">{t("contact.hours")}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary text-white rounded-md p-6">
              <h3 className="text-base font-bold mb-2">
                {t("contact.quickQuoteTitle")}
              </h3>
              <p className="text-sm text-slate-300 mb-5 leading-relaxed">
                {t("contact.quickQuoteDesc")}
              </p>
              {sendError && (
                <p className="text-sm text-amber-200 mb-3" role="alert">
                  {sendError}
                </p>
              )}
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleQuickQuote}
                  disabled={quickSending}
                  className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark disabled:opacity-60 text-white px-5 py-2.5 rounded-md text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4" />
                  {quickSending ? t("contact.sending") : t("contact.emailUsNow")}
                </button>
                <a
                  href="/Jiujiang_Hualing_Official_Company_Profile_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-2.5 rounded-md text-sm font-medium transition-colors"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Company Profile (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
