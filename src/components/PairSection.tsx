import React, { useState } from 'react';
import { SHIRT_PRODUCTS, TROUSER_PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { GarmentPlate } from './GarmentPlate';
import { AppRoute } from './MegaMenu';
import { formatProductPrice } from '../utils/catalogue';

interface PairSectionProps {
  onNavigate: (route: AppRoute) => void;
}

export function PairSection({ onNavigate }: PairSectionProps) {
  const { addPair, addItem } = useCart();
  const [selectedShirtIndex, setSelectedShirtIndex] = useState(0);
  const [shirtSize, setShirtSize] = useState('M');
  const [trouserSize, setTrouserSize] = useState('32');

  const selectedShirt = SHIRT_PRODUCTS[selectedShirtIndex];
  const trouser = TROUSER_PRODUCTS[0];

  return (
    <section
      id="the-pair"
      className="w-full bg-[#173D32] text-[#EAE6DD] py-20 md:py-28 border-b border-[#0F2820]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Coordinated Garment System Preview */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="aspect-[3/4] bg-[#F4F2EE]">
              <GarmentPlate product={selectedShirt} view="front" />
            </div>
            <div className="aspect-[3/4] bg-[#F4F2EE]">
              <GarmentPlate product={trouser} view="front" />
            </div>
          </div>

          {/* Right: Pair Architecture & Controls */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.26em] uppercase text-[#CEB2A3] mb-4">
              03 · COORDINATED ARCHITECTURE
            </p>
            <h2 className="font-display text-5xl sm:text-6xl tracking-[0.05em] leading-[0.94] text-[#EAE6DD]">
              THE SHIRT.
              <br />
              THE TROUSER.
              <br />
              THE PAIR.
            </h2>

            <p className="mt-6 text-sm sm:text-base text-[#D7D4CB] leading-relaxed">
              Baza Vero designs loose-fit formal shirts and high-rise pleated trousers as one unified proportion. Select your colourway and size combination below.
            </p>

            {/* Colourway Switcher */}
            <div className="mt-8">
              <div className="flex items-center justify-between text-xs tracking-[0.18em] uppercase text-[#C5C1BA] mb-3">
                <span>Shirt Colourway</span>
                <span className="text-[#EAE6DD]">{selectedShirt.name}</span>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {SHIRT_PRODUCTS.map((shirt, idx) => {
                  const active = idx === selectedShirtIndex;
                  return (
                    <button
                      key={shirt.id}
                      type="button"
                      onClick={() => setSelectedShirtIndex(idx)}
                      aria-label={`Select ${shirt.name}`}
                      aria-pressed={active}
                      className={`flex flex-col items-center gap-1.5 p-2 border transition-colors ${
                        active
                          ? 'border-[#EAE6DD] bg-[#0F2820]'
                          : 'border-[#567065]/40 hover:border-[#EAE6DD]/60'
                      }`}
                    >
                      <span
                        className="w-6 h-6 border border-[#EAE6DD]/25"
                        style={{ backgroundColor: shirt.colourHex }}
                      />
                      <span className="text-[10px] tracking-[0.12em] uppercase text-[#EAE6DD] truncate w-full text-center">
                        {shirt.name.replace('THE ', '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dual Size Selection */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-[#567065]/35">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C5C1BA] mb-2.5">
                  Shirt Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedShirt.sizes.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setShirtSize(s.label)}
                      className={`min-w-[42px] h-10 px-3 text-xs tracking-[0.14em] border transition-colors ${
                        shirtSize === s.label
                          ? 'bg-[#EAE6DD] text-[#173D32] border-[#EAE6DD] font-medium'
                          : 'border-[#567065]/60 text-[#EAE6DD] hover:border-[#EAE6DD]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#C5C1BA] mb-2.5">
                  Trouser Waist
                </p>
                <div className="flex flex-wrap gap-2">
                  {trouser.sizes.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setTrouserSize(s.label)}
                      className={`min-w-[42px] h-10 px-3 text-xs tracking-[0.14em] border transition-colors tabular-nums ${
                        trouserSize === s.label
                          ? 'bg-[#EAE6DD] text-[#173D32] border-[#EAE6DD] font-medium'
                          : 'border-[#567065]/60 text-[#EAE6DD] hover:border-[#EAE6DD]'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Pricing note & CTAs */}
            <div className="mt-7 pt-6 border-t border-[#567065]/35 space-y-4">
              <div className="flex items-center justify-between text-xs text-[#C5C1BA]">
                <span>Pair Pricing</span>
                <span className="tabular-nums text-[#EAE6DD]">
                  {selectedShirt.priceInr !== null && trouser.priceInr !== null
                    ? formatProductPrice(selectedShirt.priceInr + trouser.priceInr)
                    : 'Catalogue Confirmation Pending'}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => addPair(selectedShirt, shirtSize, trouser, trouserSize, 1)}
                  className="flex-1 px-6 py-4 bg-[#EAE6DD] text-[#173D32] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#FEFEFE] transition-colors whitespace-nowrap"
                >
                  SHOP THE PAIR
                </button>
                <button
                  type="button"
                  onClick={() => addItem(selectedShirt, shirtSize, 1)}
                  className="px-5 py-4 border border-[#EAE6DD]/60 text-[#EAE6DD] text-xs tracking-[0.2em] uppercase hover:bg-[#0F2820] transition-colors whitespace-nowrap"
                >
                  Shirt Only
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'product', slug: selectedShirt.slug })}
                className="text-xs tracking-[0.18em] uppercase text-[#CEB2A3] hover:text-[#EAE6DD] transition-colors"
              >
                Inspect {selectedShirt.name} Details →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
