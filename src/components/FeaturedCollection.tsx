import React from 'react';
import { SHIRT_PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';
import { AppRoute } from './MegaMenu';

interface FeaturedCollectionProps {
  onNavigate: (route: AppRoute) => void;
}

export function FeaturedCollection({ onNavigate }: FeaturedCollectionProps) {
  return (
    <section
      id="collection"
      className="w-full bg-[#EAE6DD] text-[#173D32] py-20 md:py-28 border-b border-[#D7D4CB]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#A5634B] mb-3">
              03 · SHIRT COLOURWAYS
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-[0.05em] leading-[0.96] text-[#173D32]">
              FEATURED PRODUCTS
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <p className="text-sm text-[#567065] max-w-sm leading-relaxed">
              Six measured shirt colourways in a modern loose-fit formal cut.
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shirts' })}
              className="text-xs tracking-[0.2em] uppercase font-medium text-[#173D32] border-b border-[#173D32] pb-1 w-fit whitespace-nowrap shrink-0 hover:text-[#A5634B] hover:border-[#A5634B] transition-colors"
            >
              View All Shirts
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SHIRT_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(slug) => onNavigate({ page: 'product', slug })}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
