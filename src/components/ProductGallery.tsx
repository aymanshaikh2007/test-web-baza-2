import React, { useState } from 'react';
import { Product } from '../data/products';
import { GarmentPlate } from './GarmentPlate';

interface ProductGalleryProps {
  product: Product;
}

const PLATE_VIEWS: Array<{ id: 'front' | 'back' | 'collar' | 'cuff'; label: string }> = [
  { id: 'front', label: 'Front Elevation' },
  { id: 'back', label: 'Back Structure' },
  { id: 'collar', label: 'Collar & Placket' },
  { id: 'cuff', label: 'Cuff & Finish' },
];

export function ProductGallery({ product }: ProductGalleryProps) {
  const hasReal = product.realProductImages.length > 0;
  const [activeIndex, setActiveIndex] = useState(0);

  const views = product.category === 'trouser' ? PLATE_VIEWS.slice(0, 2) : PLATE_VIEWS;

  return (
    <div className="space-y-4">
      <div className="aspect-[3/4] w-full bg-[#F4F2EE] border border-[#D7D4CB] overflow-hidden">
        {hasReal ? (
          <img
            src={product.realProductImages[activeIndex] ?? product.realProductImages[0]}
            alt={`${product.name} view ${activeIndex + 1}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        ) : (
          <GarmentPlate
            product={product}
            view={(views[activeIndex] ?? views[0]).id}
          />
        )}
      </div>

      {/* Angle / Plate Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(hasReal ? product.realProductImages.map((_, i) => ({ id: i, label: `View 0${i + 1}` })) : views).map(
          (item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`py-2.5 px-3 text-[11px] tracking-[0.14em] uppercase border transition-colors ${
                  active
                    ? 'bg-[#173D32] text-[#EAE6DD] border-[#173D32]'
                    : 'bg-[#F4F2EE] text-[#567065] border-[#D7D4CB] hover:border-[#173D32] hover:text-[#173D32]'
                }`}
              >
                {item.label}
              </button>
            );
          }
        )}
      </div>
    </div>
  );
}
