import React from 'react';
import { COLLECTIONS } from '../data/collections';
import { SHIRT_PRODUCTS, TROUSER_PRODUCTS } from '../data/products';
import { GarmentPlate } from './GarmentPlate';
import { AppRoute } from './MegaMenu';

interface ShopByCollectionProps {
  onNavigate: (route: AppRoute) => void;
}

export function ShopByCollection({ onNavigate }: ShopByCollectionProps) {
  const collectionRoute = (slug: string): AppRoute => {
    if (slug === 'shirts') return { page: 'shirts' };
    if (slug === 'trousers') return { page: 'trousers' };
    return { page: 'collections', filter: 'pair' };
  };

  const previewProductFor = (slug: string) => {
    if (slug === 'trousers') return TROUSER_PRODUCTS[1] ?? TROUSER_PRODUCTS[0]; // The Grey Trouser
    if (slug === 'the-pair') return SHIRT_PRODUCTS[5]; // The Rosewood
    return SHIRT_PRODUCTS[0]; // The Pine
  };

  return (
    <section
      id="shop-by-collection"
      className="w-full bg-[#F4F2EE] text-[#173D32] py-20 md:py-28 border-b border-[#D7D4CB]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#A5634B] mb-3">
              02 · CURATED ARCHITECTURE
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-[0.05em] leading-[0.96] text-[#173D32]">
              SHOP BY COLLECTION
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <p className="text-sm text-[#567065] max-w-sm leading-relaxed">
              Release 01 is structured around two foundational silhouettes and one coordinated system.
            </p>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'collections', filter: 'all' })}
              className="text-xs tracking-[0.2em] uppercase font-medium text-[#173D32] border-b border-[#173D32] pb-1 w-fit whitespace-nowrap shrink-0 hover:text-[#A5634B] hover:border-[#A5634B] transition-colors cursor-pointer"
            >
              Explore All Pieces
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {COLLECTIONS.map((collection) => {
            const previewProduct = previewProductFor(collection.slug);
            const route = collectionRoute(collection.slug);
            const previewImage = previewProduct.realProductImages[0];

            return (
              <article
                key={collection.id}
                className="group flex flex-col rounded-[18px] overflow-hidden bg-[#EAE6DD] border border-[#D7D4CB] transition-transform duration-300 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onNavigate(route)}
                  aria-label={`Open ${collection.title} collection`}
                  className="aspect-[4/3] w-full rounded-t-[18px] overflow-hidden bg-[#F4F2EE] text-left focus-visible:outline-2 focus-visible:outline-[#173D32] cursor-pointer flex items-center justify-center"
                >
                  {previewImage ? (
                    <img
                      src={previewImage}
                      alt={collection.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-contain p-5 drop-shadow-[0_12px_18px_rgba(10,27,22,0.14)] transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <GarmentPlate product={previewProduct} view="front" />
                  )}
                </button>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <p className="text-xs tracking-[0.18em] uppercase text-[#567065]">
                      {collection.subtitle}
                    </p>
                    <h3 className="mt-2 font-display text-3xl tracking-[0.08em] text-[#173D32]">
                      {collection.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#252729] leading-relaxed">
                      {collection.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#D7D4CB] flex items-center justify-between">
                    <span className="text-xs text-[#567065] tabular-nums">
                      {collection.productIds.length}{' '}
                      {collection.productIds.length === 1 ? 'Piece' : 'Pieces'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate(route)}
                      className="text-xs tracking-[0.18em] uppercase font-medium text-[#173D32] hover:text-[#A5634B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Explore Collection →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
