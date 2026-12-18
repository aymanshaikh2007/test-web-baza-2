import React, { useState } from 'react';
import { Product } from '../data/products';
import { formatProductPrice } from '../utils/catalogue';
import { GarmentPlate } from './GarmentPlate';

interface ProductCardProps {
  product: Product;
  onSelect: (slug: string) => void;
}

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);

  const hasRealImages = product.realProductImages.length > 0;

  return (
    <article
      className="group flex flex-col rounded-[18px] overflow-hidden bg-[#EAE6DD] border border-[#D7D4CB] transition-transform duration-300 hover:-translate-y-0.5"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button
        type="button"
        onClick={() => onSelect(product.slug)}
        aria-label={`View ${product.name}`}
        className="relative aspect-[3/4] w-full rounded-t-[18px] overflow-hidden bg-[#F4F2EE] text-left focus-visible:outline-2 focus-visible:outline-[#173D32]"
      >
        {hasRealImages ? (
          <>
            <img
              src={product.realProductImages[0]}
              alt={`${product.name} — ${product.subtitle}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              className={`w-full h-full object-contain p-5 drop-shadow-[0_12px_18px_rgba(10,27,22,0.14)] transition-opacity duration-500 ${
                hovered && product.realProductImages[1] ? 'opacity-0' : 'opacity-100'
              }`}
            />
            {product.realProductImages[1] && (
              <img
                src={product.realProductImages[1]}
                alt={`${product.name} back view`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className={`absolute inset-0 w-full h-full object-contain p-5 drop-shadow-[0_12px_18px_rgba(10,27,22,0.14)] transition-opacity duration-500 ${
                  hovered ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
          </>
        ) : (
          <div className="relative w-full h-full">
            <div
              className={`w-full h-full transition-opacity duration-300 ${
                hovered ? 'opacity-0' : 'opacity-100'
              }`}
            >
              <GarmentPlate product={product} view="front" />
            </div>
            <div
              className={`absolute inset-0 w-full h-full transition-opacity duration-300 ${
                hovered ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <GarmentPlate product={product} view="back" />
            </div>
          </div>
        )}
      </button>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-display text-2xl tracking-[0.08em] text-[#173D32]">
              {product.name}
            </h3>
            <span
              className="w-3.5 h-3.5 shrink-0 border border-[#173D32]/25"
              style={{ backgroundColor: product.colourHex }}
              title={product.colourName}
            />
          </div>

          <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#567065]">
            {product.subtitle}
          </p>

          <p className="mt-3 text-xs text-[#252729] tabular-nums">
            {formatProductPrice(product.priceInr, product.pricePlaceholderLabel)}
          </p>
        </div>

        <div className="pt-3 border-t border-[#D7D4CB] flex items-center justify-between gap-3">
          <span className="text-xs text-[#567065] truncate">{product.colourName}</span>
          <button
            type="button"
            onClick={() => onSelect(product.slug)}
            className="text-xs tracking-[0.18em] uppercase font-medium text-[#173D32] hover:text-[#A5634B] transition-colors whitespace-nowrap shrink-0"
          >
            View Product →
          </button>
        </div>
      </div>
    </article>
  );
}
