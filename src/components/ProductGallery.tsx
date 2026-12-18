import React, { useEffect, useState } from 'react';
import { Product } from '../data/products';
import { GarmentPlate } from './GarmentPlate';

interface ProductGalleryProps {
  product: Product;
}

const REAL_IMAGE_LABELS = ['Front', 'Back', 'Side Profile'];

const PLATE_VIEWS: Array<{ id: 'front' | 'back' | 'collar' | 'cuff'; label: string }> = [
  { id: 'front', label: 'Front Elevation' },
  { id: 'back', label: 'Back Structure' },
  { id: 'collar', label: 'Collar & Placket' },
  { id: 'cuff', label: 'Cuff & Finish' },
];

export function ProductGallery({ product }: ProductGalleryProps) {
  const hasReal = product.realProductImages.length > 0;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [product.id]);

  const views = product.category === 'trouser' ? PLATE_VIEWS.slice(0, 2) : PLATE_VIEWS;
  const activeUrl = product.realProductImages[activeIndex] ?? product.realProductImages[0];

  return (
    <div className="space-y-4">
      <div className="relative aspect-[3/4] w-full rounded-[18px] bg-[#F4F2EE] border border-[#D7D4CB] overflow-hidden flex items-center justify-center">
        {hasReal ? (
          <img
            key={activeUrl}
            src={activeUrl}
            alt={`${product.name} ${REAL_IMAGE_LABELS[activeIndex] ?? `view ${activeIndex + 1}`}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain p-6 sm:p-8 drop-shadow-[0_18px_24px_rgba(10,27,22,0.16)] transition-opacity duration-300"
          />
        ) : (
          <GarmentPlate
            product={product}
            view={(views[activeIndex] ?? views[0]).id}
          />
        )}
      </div>

      {/* Angle / Plate Selector */}
      <div
        className={`grid gap-3 ${
          hasReal
            ? product.realProductImages.length === 3
              ? 'grid-cols-3'
              : 'grid-cols-2 sm:grid-cols-4'
            : 'grid-cols-2 sm:grid-cols-4'
        }`}
      >
        {(hasReal
          ? product.realProductImages.map((_, i) => ({
              id: i,
              label: REAL_IMAGE_LABELS[i] ?? `View 0${i + 1}`,
            }))
          : views
        ).map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`py-2.5 px-3 rounded-[18px] text-[11px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#173D32] text-[#EAE6DD] border-[#173D32]'
                  : 'bg-[#F4F2EE] text-[#567065] border-[#D7D4CB] hover:border-[#173D32] hover:text-[#173D32]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
