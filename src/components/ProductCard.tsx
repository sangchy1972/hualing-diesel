"use client";

import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/product";
import { useQuoteStore } from "@/store/quote-store";
import { useTranslation } from "@/lib/use-translation";
import { ShoppingCart, Eye } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { t } = useTranslation();
  const addItem = useQuoteStore((s) => s.addItem);
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAddToQuote = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const hasValidImage =
    product.images &&
    product.images.length > 0 &&
    !product.images[0].includes("fuel-pump-") &&
    !imgError;

  return (
    <div className="bg-bg-white rounded-xl border border-border hover:shadow-lg transition-all duration-300 overflow-hidden group">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-square bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
          {hasValidImage ? (
            <Image
              src={product.images[0]}
              alt={`${product.productName} - ${product.oemNumber}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-primary/10 flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <p className="text-xs text-gray-400">{product.pumpModel || product.productName}</p>
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-primary/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="flex items-center gap-2 text-white font-medium text-sm">
              <Eye className="w-4 h-4" />
              {t("products.viewDetails")}
            </span>
          </div>
        </div>
      </Link>

      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="bg-primary/10 text-primary text-xs font-mono font-semibold px-2 py-0.5 rounded">
            {product.oemNumber}
          </span>
        </div>

        <h3 className="font-semibold text-text text-sm mb-1 line-clamp-1">
          {product.productName}
        </h3>

        {product.pumpModel && (
          <p className="text-xs text-text-light mb-2 font-mono">
            {product.pumpModel}
          </p>
        )}

        <p className="text-xs text-text-light line-clamp-2 mb-3 min-h-[2rem]">
          {product.application || "\u2014"}
        </p>

        <div className="flex gap-2">
          <button
            onClick={handleAddToQuote}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-all ${
              added
                ? "bg-success text-white"
                : "bg-accent hover:bg-accent-dark text-white"
            }`}
            aria-label={added ? "Added to quote" : `Add ${product.productName} to quote`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            {added ? "Added!" : t("products.addToQuote")}
          </button>
          <Link
            href={`/products/${product.id}`}
            className="flex items-center justify-center py-2 px-3 rounded-lg text-xs font-medium border border-border hover:border-primary hover:text-primary transition-colors"
            aria-label={`View ${product.productName} details`}
          >
            <Eye className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
