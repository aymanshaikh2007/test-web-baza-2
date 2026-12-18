import React, { useState } from 'react';
import { ALL_PRODUCTS, SHIRT_PRODUCTS, TROUSER_PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { PairSection } from '../components/PairSection';
import { AppRoute } from '../components/MegaMenu';

interface CollectionPageProps {
  initialFilter?: 'all' | 'shirt' | 'trouser' | 'pair';
  onNavigate: (route: AppRoute) => void;
}

export function CollectionsPage({ initialFilter = 'all', onNavigate }: CollectionPageProps) {
  const [filter, setFilter] = useState<'all' | 'shirt' | 'trouser' | 'pair'>(initialFilter);

  const visibleProducts =
    filter === 'shirt'
      ? SHIRT_PRODUCTS
      : filter === 'trouser'
      ? TROUSER_PRODUCTS
      : ALL_PRODUCTS;

  return (
    <main className="pt-28 bg-[#EAE6DD] text-[#173D32]">
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 md:py-16 border-b border-[#D7D4CB]">
        <p className="text-xs tracking-[0.26em] uppercase text-[#A5634B] mb-3">
          RELEASE 01 · INDIA
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-[0.05em] leading-[0.95]">
            COLLECTIONS
          </h1>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter collection">
            {(
              [
                { id: 'all', label: 'All Pieces' },
                { id: 'shirt', label: 'Shirts (6)' },
                { id: 'trouser', label: 'Trousers' },
                { id: 'pair', label: 'The Pair' },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2.5 rounded-[18px] text-xs tracking-[0.18em] uppercase border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#173D32] text-[#EAE6DD] border-[#173D32]'
                      : 'bg-[#F4F2EE] text-[#173D32] border-[#C5C1BA] hover:border-[#173D32]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {filter === 'pair' ? (
        <PairSection onNavigate={onNavigate} />
      ) : (
        <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-14 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={(slug) => onNavigate({ page: 'product', slug })}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export function ShirtsPage({ onNavigate }: { onNavigate: (route: AppRoute) => void }) {
  const [selectedColour, setSelectedColour] = useState<string>('all');

  const items =
    selectedColour === 'all'
      ? SHIRT_PRODUCTS
      : SHIRT_PRODUCTS.filter((p) => p.slug === selectedColour);

  return (
    <main className="pt-28 pb-24 bg-[#EAE6DD] text-[#173D32]">
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 md:py-16 border-b border-[#D7D4CB]">
        <p className="text-xs tracking-[0.26em] uppercase text-[#A5634B] mb-3">
          MODERN LOOSE-FIT FORMAL SHIRTS
        </p>
        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-[0.05em] leading-[0.95]">
          THE SIX SHIRTS
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#567065] max-w-xl leading-relaxed">
          Designed around clean shoulder framing, balanced collar stance, and fluid chest ease across six permanent tones.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedColour('all')}
            className={`px-4 py-2 rounded-[18px] text-xs tracking-[0.16em] uppercase border ${
              selectedColour === 'all'
                ? 'bg-[#173D32] text-[#EAE6DD] border-[#173D32]'
                : 'bg-[#F4F2EE] text-[#173D32] border-[#C5C1BA]'
            }`}
          >
            All Colourways
          </button>
          {SHIRT_PRODUCTS.map((shirt) => (
            <button
              key={shirt.id}
              type="button"
              onClick={() => setSelectedColour(shirt.slug)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-[18px] text-xs tracking-[0.14em] uppercase border ${
                selectedColour === shirt.slug
                  ? 'bg-[#173D32] text-[#EAE6DD] border-[#173D32]'
                  : 'bg-[#F4F2EE] text-[#173D32] border-[#C5C1BA]'
              }`}
            >
              <span
                className="w-3 h-3 border border-black/20"
                style={{ backgroundColor: shirt.colourHex }}
                aria-hidden="true"
              />
              <span>{shirt.name.replace('THE ', '')}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={(slug) => onNavigate({ page: 'product', slug })}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export function TrousersPage({ onNavigate }: { onNavigate: (route: AppRoute) => void }) {
  return (
    <main className="pt-28 bg-[#EAE6DD] text-[#173D32]">
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 md:py-16 border-b border-[#D7D4CB]">
        <p className="text-xs tracking-[0.26em] uppercase text-[#A5634B] mb-3">
          HIGH-RISE PLEATED &amp; FORMAL TROUSERS
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-[0.05em] leading-[0.95]">
              THE TROUSERS
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#567065] max-w-xl leading-relaxed">
              Tailored formal trousers engineered to anchor every Baza Vero shirt across Forest Charcoal, Grey, and Cream.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'collections', filter: 'pair' })}
            className="px-7 py-3.5 rounded-[18px] bg-[#173D32] text-[#EAE6DD] text-xs tracking-[0.22em] uppercase font-medium w-fit whitespace-nowrap shrink-0 hover:bg-[#0F2820]"
          >
            Configure The Pair
          </button>
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-14 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {TROUSER_PRODUCTS.map((trouser) => (
            <ProductCard
              key={trouser.id}
              product={trouser}
              onSelect={(slug) => onNavigate({ page: 'product', slug })}
            />
          ))}
        </div>
      </section>

      <PairSection onNavigate={onNavigate} />
    </main>
  );
}
