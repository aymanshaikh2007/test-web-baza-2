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
  const [selectedTrouserIndex, setSelectedTrouserIndex] = useState(0);
  const [shirtSize, setShirtSize] = useState('M');
  const [trouserSize, setTrouserSize] = useState('32');

  const selectedShirt = SHIRT_PRODUCTS[selectedShirtIndex] ?? SHIRT_PRODUCTS[0];
  const selectedTrouser = TROUSER_PRODUCTS[selectedTrouserIndex] ?? TROUSER_PRODUCTS[0];

  return (
    <section
      id="the-pair"
      className="w-full bg-[#173D32] text-[#EAE6DD] py-20 md:py-28 border-b border-[#0F2820]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Coordinated Garment System Preview */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'product', slug: selectedShirt.slug })}
              aria-label={`Inspect ${selectedShirt.name}`}
              className="aspect-[3/4] rounded-[18px] bg-[#F4F2EE] flex items-center justify-center overflow-hidden cursor-pointer group"
            >
              {selectedShirt.realProductImages[0] ? (
                <img
                  src={selectedShirt.realProductImages[0]}
                  alt={selectedShirt.name}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-contain p-6 drop-shadow-[0_14px_20px_rgba(10,27,22,0.16)] transition-transform duration-500 group-hover:scale-[1.02]"
                />
              ) : (
                <GarmentPlate product={selectedShirt} view="front" />
              )}
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'product', slug: selectedTrouser.slug })}
              aria-label={`Inspect ${selectedTrouser.name}`}
              className="aspect-[3/4] rounded-[18px] bg-[#F4F2EE] flex items-center justify-center overflow-hidden cursor-pointer group"
            >
              {selectedTrouser.realProductImages[0] ? (
                <img
                  src={selectedTrouser.realProductImages[0]}
                  alt={selectedTrouser.name}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-contain p-6 drop-shadow-[0_14px_20px_rgba(10,27,22,0.16)] transition-transform duration-500 group-hover:scale-[1.02]"
                />
              ) : (
                <GarmentPlate product={selectedTrouser} view="front" />
              )}
            </button>
          </div>

          {/* Right: Pair Architecture & Controls */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.26em] uppercase text-[#CEB2A3] mb-4">
              04 · COORDINATED ARCHITECTURE
            </p>
            <h2 className="font-display text-5xl sm:text-6xl tracking-[0.05em] leading-[0.94] text-[#EAE6DD]">
              THE SHIRT.
              <br />
              THE TROUSER.
              <br />
              THE PAIR.
            </h2>

            <p className="mt-6 text-sm sm:text-base text-[#D7D4CB] leading-relaxed">
              Baza Vero designs loose-fit formal shirts and formal trousers as one unified proportion. Select your shirt, trouser, and size combination below.
            </p>

            {/* Shirt Colourway Switcher */}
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
                      className={`flex flex-col items-center gap-1.5 p-2 rounded-[18px] border transition-colors cursor-pointer ${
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

            {/* Trouser Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs tracking-[0.18em] uppercase text-[#C5C1BA] mb-2.5">
                <span>Trouser</span>
                <span className="text-[#EAE6DD]">{selectedTrouser.name}</span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {TROUSER_PRODUCTS.map((trouser, idx) => {
                  const active = idx === selectedTrouserIndex;
                  return (
                    <button
                      key={trouser.id}
                      type="button"
                      onClick={() => setSelectedTrouserIndex(idx)}
                      aria-label={`Select ${trouser.name}`}
                      aria-pressed={active}
                      className={`flex items-center gap-2 p-2.5 rounded-[18px] border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#EAE6DD] bg-[#0F2820]'
                          : 'border-[#567065]/40 hover:border-[#EAE6DD]/60'
                      }`}
                    >
                      <span
                        className="w-4 h-4 shrink-0 border border-[#EAE6DD]/25"
                        style={{ backgroundColor: trouser.colourHex }}
                      />
                      <span className="text-[10px] tracking-[0.12em] uppercase text-[#EAE6DD] truncate">
                        {trouser.colourName}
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
                      className={`min-w-[42px] h-10 px-3 rounded-[18px] text-xs tracking-[0.14em] border transition-colors cursor-pointer ${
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
                  {selectedTrouser.sizes.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setTrouserSize(s.label)}
                      className={`min-w-[42px] h-10 px-3 rounded-[18px] text-xs tracking-[0.14em] border transition-colors tabular-nums cursor-pointer ${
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
                  {selectedShirt.priceInr !== null && selectedTrouser.priceInr !== null
                    ? formatProductPrice(selectedShirt.priceInr + selectedTrouser.priceInr)
                    : 'Catalogue Confirmation Pending'}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => addPair(selectedShirt, shirtSize, selectedTrouser, trouserSize, 1)}
                  className="flex-1 px-6 py-4 rounded-[18px] bg-[#EAE6DD] text-[#173D32] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#FEFEFE] transition-colors whitespace-nowrap cursor-pointer"
                >
                  SHOP THE PAIR
                </button>
                <button
                  type="button"
                  onClick={() => addItem(selectedShirt, shirtSize, 1)}
                  className="px-5 py-4 rounded-[18px] border border-[#EAE6DD]/60 text-[#EAE6DD] text-xs tracking-[0.2em] uppercase hover:bg-[#0F2820] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Shirt Only
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigate({ page: 'product', slug: selectedShirt.slug })}
                className="text-xs tracking-[0.18em] uppercase text-[#CEB2A3] hover:text-[#EAE6DD] transition-colors cursor-pointer"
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
