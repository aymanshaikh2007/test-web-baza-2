import React from 'react';
import { SHIRT_PRODUCTS, TROUSER_PRODUCTS } from '../data/products';
import { ProductCard } from './ProductCard';
import { AppRoute } from './MegaMenu';

interface FeaturedCollectionProps {
  onNavigate: (route: AppRoute) => void;
}

export function FeaturedCollection({ onNavigate }: FeaturedCollectionProps) {
  return (
    <section
      id="collection"
      className="w-full bg-[#809288] text-[#0A1B16] py-20 md:py-28 border-b border-[#0A1B16]/15"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#0A1B16]/85 font-medium mb-3">
              03 · FEATURED PRODUCTS
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-[0.05em] leading-[0.96] text-[#0A1B16]">
              THE ESSENTIALS.
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <p className="text-sm text-[#0A1B16]/85 max-w-sm leading-relaxed">
              A considered selection of refined shirts and tailored trousers. Designed to work together, made to stand apart.
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'shirts' })}
              className="text-xs tracking-[0.2em] uppercase font-medium text-[#0A1B16] border-b border-[#0A1B16] pb-1 w-fit whitespace-nowrap shrink-0 hover:text-[#FEFEFE] hover:border-[#FEFEFE] transition-colors"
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

        {/* Tailored Trousers Row (includes WOOD) */}
        <div className="mt-16 md:mt-20 pt-14 border-t border-[#0A1B16]/20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.26em] uppercase text-[#0A1B16]/85 font-medium mb-2">
                03B · FORMAL TROUSERS
              </p>
              <h3 className="font-display text-3xl sm:text-4xl tracking-[0.06em] leading-none text-[#0A1B16]">
                THE TROUSER LINEUP
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'trousers' })}
              className="text-xs tracking-[0.2em] uppercase font-medium text-[#0A1B16] border-b border-[#0A1B16] pb-1 w-fit whitespace-nowrap shrink-0 hover:text-[#FEFEFE] hover:border-[#FEFEFE] transition-colors"
            >
              View All Trousers
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {TROUSER_PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(slug) => onNavigate({ page: 'product', slug })}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
