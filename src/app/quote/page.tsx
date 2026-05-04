"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslation } from "@/lib/use-translation";
import { useQuoteStore } from "@/store/quote-store";
import { inquiryMailtoHref } from "@/lib/mailto";
import { postInquiry } from "@/lib/submit-inquiry";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingCart,
  Send,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";

export default function QuotePage() {
  const { t } = useTranslation();
  const { items, removeItem, updateQuantity, clearAll } = useQuoteStore();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    whatsapp: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendError(null);
    const subject = `Quote Request from ${formData.company || formData.name}`;
    const body = `
Name: ${formData.name}
Company: ${formData.company}
Email: ${formData.email}
WhatsApp: ${formData.whatsapp}

Products:
${items.map((i) => `- ${i.product.productName} (${i.product.oemNumber}) x${i.quantity}`).join("\n")}

Message: ${formData.message}
    `.trim();

    setSending(true);
    const result = await postInquiry({
      kind: "quote",
      name: formData.name,
      company: formData.company,
      email: formData.email,
      whatsapp: formData.whatsapp,
      message: formData.message,
      items: items.map((i) => ({
        productName: i.product.productName,
        oemNumber: i.product.oemNumber,
        quantity: i.quantity,
      })),
    });
    setSending(false);

    if (result.ok) {
      clearAll();
      setSubmitted(true);
      return;
    }
    if (result.code === "EMAIL_NOT_CONFIGURED") {
      window.location.href = inquiryMailtoHref(subject, body);
      clearAll();
      setSubmitted(true);
      return;
    }
    setSendError(t("quote.sendFailed"));
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-success" />
          </div>
          <h1 className="text-2xl font-bold text-text mb-3">
            {t("quote.submitted")}
          </h1>
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-light transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("quote.backHome")}
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-10 h-10 text-gray-300" />
          </div>
          <h1 className="text-xl font-bold text-text mb-2">
            {t("quote.empty")}
          </h1>
          <p className="text-text-light mb-6">{t("quote.emptyDesc")}</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            {t("quote.browseProducts")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="bg-primary text-white py-10">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            {t("quote.title")}
          </h1>
          <p className="text-blue-200">{t("quote.subtitle")}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quote Items */}
          <div className="lg:col-span-2">
            <div className="bg-bg-white rounded-xl border border-border overflow-hidden">
              {/* Table header */}
              <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-3 bg-gray-50 text-sm font-medium text-text-light">
                <div className="col-span-5">{t("quote.product")}</div>
                <div className="col-span-2">{t("quote.oemNumber")}</div>
                <div className="col-span-3 text-center">
                  {t("quote.quantity")}
                </div>
                <div className="col-span-2 text-right">{t("quote.remove")}</div>
              </div>

              {/* Items */}
              {items.map((item) => (
                <div
                  key={item.product.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-4 border-t border-border items-center"
                >
                  <div className="md:col-span-5">
                    <Link
                      href={`/products/${item.product.id}`}
                      className="font-medium text-text hover:text-primary transition-colors"
                    >
                      {item.product.productName}
                    </Link>
                    {item.product.pumpModel && (
                      <p className="text-xs text-text-light font-mono">
                        {item.product.pumpModel}
                      </p>
                    )}
                  </div>
                  <div className="md:col-span-2">
                    <span className="font-mono text-sm text-primary">
                      {item.product.oemNumber}
                    </span>
                  </div>
                  <div className="md:col-span-3 flex items-center justify-center gap-2">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      className="w-8 h-8 flex items-center justify-center rounded border border-border hover:border-primary transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-10 text-center font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="w-8 h-8 flex items-center justify-center rounded border border-border hover:border-primary transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="md:col-span-2 flex md:justify-end">
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="md:hidden">{t("quote.remove")}</span>
                    </button>
                  </div>
                </div>
              ))}

              {/* Footer */}
              <div className="px-6 py-4 bg-gray-50 flex items-center justify-between">
                <span className="text-sm text-text-light">
                  {t("quote.totalItems")}: {items.length}
                </span>
                <button
                  onClick={clearAll}
                  className="text-sm text-red-500 hover:underline"
                >
                  {t("quote.clearAll")}
                </button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-1">
            <div className="bg-bg-white rounded-xl border border-border p-6">
              <h2 className="text-lg font-semibold text-text mb-4">
                {t("quote.yourInfo")}
              </h2>
              {sendError && (
                <p className="text-sm text-red-600 mb-3" role="alert">
                  {sendError}
                </p>
              )}
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    {t("quote.name")} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    {t("quote.company")} *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    {t("quote.email")} *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    {t("quote.whatsapp")}
                  </label>
                  <input
                    type="text"
                    value={formData.whatsapp}
                    onChange={(e) =>
                      setFormData({ ...formData, whatsapp: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    {t("quote.message")}
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder={t("quote.messagePlaceholder")}
                    className="w-full px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:border-primary resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark disabled:opacity-60 text-white py-3 rounded-lg font-medium transition-colors"
                >
                  <Send className="w-4 h-4" />
                  {sending ? t("quote.sending") : t("quote.submit")}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
