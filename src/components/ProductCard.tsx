"use client";

import Link from "next/link";
import Image from "next/image";
import { Product } from "@/types/product";
import { useQuoteStore } from "@/store/quote-store";
import { useTranslation } from "@/lib/use-translation";
import { ShoppingCart, ArrowUpRight, Check } from "lucide-react";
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
    <div className="bg-bg-white rounded-md border border-border hover:border-primary/40 hover:shadow-md transition-all duration-200 overflow-hidden group flex flex-col">
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-[4/3] bg-white border-b border-slate-100 p-4 overflow-hidden flex items-center justify-center">
          {hasValidImage ? (
            <Image
              src={product.images[0]}
              alt={`${product.productName} - ${product.oemNumber}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-contain p-3 group-hover:scale-[1.04] transition-transform duration-300"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="text-center px-3">
              <div className="text-xs font-mono font-semibold text-primary/70 tracking-wide uppercase">
                OEM {product.oemNumber}
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {product.pumpModel || product.productName}
              </p>
            </div>
          )}
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="bg-slate-100 text-primary text-xs font-mono font-semibold px-2 py-0.5 rounded-sm border border-slate-200/80">
            {product.oemNumber}
          </span>
          {product.pumpModel && (
            <span className="text-[11px] text-slate-400 font-mono truncate">
              {product.pumpModel}
            </span>
          )}
        </div>

        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-text text-sm mb-1 line-clamp-1 group-hover:text-primary transition-colors">
            {product.productName}
          </h3>
        </Link>

        <p className="text-xs text-text-light line-clamp-2 mb-4 min-h-[2rem] leading-relaxed">
          {product.application || "\u2014"}
        </p>

        <div className="flex gap-2 mt-auto">
          <button
            onClick={handleAddToQuote}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer ${
              added
                ? "bg-success text-white"
                : "bg-primary hover:bg-primary-light text-white"
            }`}
            aria-label={added ? "Added to quote" : `Add ${product.productName} to quote`}
          >
            {added ? <Check className="w-3.5 h-3.5" /> : <ShoppingCart className="w-3.5 h-3.5" />}
            {added ? "Added" : t("products.addToQuote")}
          </button>
          <Link
            href={`/products/${product.id}`}
            className="flex items-center justify-center py-2 px-2.5 rounded-md text-xs font-medium border border-border text-slate-600 hover:border-primary hover:text-primary transition-colors"
            aria-label={`View ${product.productName} details`}
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
