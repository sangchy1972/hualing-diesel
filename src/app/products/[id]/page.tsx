"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "@/lib/use-translation";
import { useQuoteStore } from "@/store/quote-store";
import { getProductById, products } from "@/data/products";
import { CATEGORY_LABELS } from "@/types/product";
import ProductCard from "@/components/ProductCard";
import {
  ShoppingCart,
  ArrowLeft,
  Tag,
  Cog,
  Wrench,
  Box,
  CheckCircle,
} from "lucide-react";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { t } = useTranslation();
  const addItem = useQuoteStore((s) => s.addItem);
  const [added, setAdded] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [imgErrors, setImgErrors] = useState<Set<number>>(new Set());

  const product = getProductById(params.id as string);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text mb-2">
            Product Not Found
          </h1>
          <p className="text-text-light mb-4">
            The product you are looking for does not exist.
          </p>
          <Link
            href="/products"
            className="text-accent hover:underline font-medium"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToQuote = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  const handleImgError = (idx: number) => {
    setImgErrors((prev) => new Set(prev).add(idx));
  };

  const hasValidImages =
    product.images &&
    product.images.length > 0 &&
    !product.images[0].includes("fuel-pump-");

  const specs = [
    {
      icon: Tag,
      label: t("productDetail.oemNumber"),
      value: product.oemNumber,
    },
    {
      icon: Cog,
      label: t("productDetail.pumpModel"),
      value: product.pumpModel || "\u2014",
    },
    {
      icon: Wrench,
      label: t("productDetail.application"),
      value: product.application || "\u2014",
    },
    {
      icon: Box,
      label: t("productDetail.engineModel"),
      value: product.engineModel || "\u2014",
    },
  ];

  return (
    <div className="min-h-screen bg-bg">
      <div className="bg-bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav className="flex items-center gap-2 text-sm text-text-light" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary">
              {t("common.home")}
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/products" className="hover:text-primary">
              {t("nav.products")}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-text">{product.oemNumber}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-1 text-sm text-text-light hover:text-primary mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {t("common.back")}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="space-y-3">
            <div className="bg-bg-white rounded-xl border border-border overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center relative">
                {hasValidImages && !imgErrors.has(selectedImage) ? (
                  <Image
                    src={product.images[selectedImage]}
                    alt={`${product.productName} - ${product.oemNumber}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-contain"
                    priority
                    onError={() => handleImgError(selectedImage)}
                  />
                ) : (
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                      <svg
                        className="w-12 h-12 text-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </div>
                    <p className="text-sm text-gray-400">
                      {product.productName} - {product.oemNumber}
                    </p>
                  </div>
                )}
              </div>
            </div>
            {hasValidImages && product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`shrink-0 w-20 h-20 rounded-lg border-2 overflow-hidden transition-all relative ${
                      selectedImage === idx
                        ? "border-primary shadow-md"
                        : "border-border hover:border-primary/50"
                    }`}
                    aria-label={`View image ${idx + 1}`}
                  >
                    {!imgErrors.has(idx) ? (
                      <Image
                        src={img}
                        alt={`${product.productName} view ${idx + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                        onError={() => handleImgError(idx)}
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                        <span className="text-xs text-gray-400">{idx + 1}</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <span className="inline-block bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full mb-3">
              {CATEGORY_LABELS[product.category]?.en || product.category}
            </span>

            <h1 className="text-2xl md:text-3xl font-bold text-text mb-2">
              {product.productName}
            </h1>

            {product.pumpModel && (
              <p className="text-lg text-text-light font-mono mb-4">
                {product.pumpModel}
              </p>
            )}

            <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-6">
              <div className="text-xs text-accent font-medium mb-1">
                OEM Number
              </div>
              <div className="text-xl font-mono font-bold text-text">
                {product.oemNumber}
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-semibold text-text mb-3">
                {t("productDetail.specifications")}
              </h2>
              <div className="space-y-3">
                {specs.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="flex items-start gap-3 py-2 border-b border-border last:border-0"
                    >
                      <Icon className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                      <div>
                        <div className="text-xs text-text-light">
                          {spec.label}
                        </div>
                        <div className="text-sm font-medium text-text">
                          {spec.value}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleAddToQuote}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-lg font-medium transition-all ${
                  added
                    ? "bg-success text-white"
                    : "bg-accent hover:bg-accent-dark text-white"
                }`}
              >
                {added ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Added to Quote!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    {t("productDetail.addToQuote")}
                  </>
                )}
              </button>
              <Link
                href="/contact"
                className="flex items-center justify-center py-3 px-6 rounded-lg font-medium border-2 border-primary text-primary hover:bg-primary hover:text-white transition-colors"
              >
                {t("productDetail.requestQuote")}
              </Link>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-xl font-bold text-text mb-6">
              {t("productDetail.relatedProducts")}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
