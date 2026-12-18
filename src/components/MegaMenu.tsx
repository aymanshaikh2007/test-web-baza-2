import React from 'react';
import { CAMPAIGN_ASSETS, SHIRT_PRODUCTS, TROUSER_PRODUCTS } from '../data/products';

export type AppRoute =
  | { page: 'home' }
  | { page: 'collections'; filter?: 'all' | 'shirt' | 'trouser' | 'pair' }
  | { page: 'shirts' }
  | { page: 'trousers' }
  | { page: 'product'; slug: string }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'account' }
  | { page: 'policy'; topic: 'shipping' | 'returns' | 'privacy' | 'terms' };

interface MegaMenuProps {
  activeMenu: 'collections' | 'shirts' | 'trousers' | null;
  onNavigate: (route: AppRoute) => void;
  onClose: () => void;
}

export function MegaMenu({ activeMenu, onNavigate, onClose }: MegaMenuProps) {
  if (!activeMenu) return null;

  const go = (route: AppRoute) => {
    onNavigate(route);
    onClose();
  };

  return (
    <div
      className="hidden md:block absolute left-0 right-0 top-full rounded-b-[18px] overflow-hidden bg-[#EAE6DD] text-[#173D32] border-b border-[#D7D4CB] shadow-lg z-40"
      onMouseLeave={onClose}
    >
      <div className="max-w-[1360px] mx-auto px-8 py-10 grid grid-cols-12 gap-8">
        <div className="col-span-3 border-r border-[#D7D4CB] pr-6">
          <p className="font-display text-sm tracking-[0.2em] text-[#567065] mb-4">
            RELEASE 01
          </p>
          <ul className="space-y-3 text-sm">
            <li>
              <button
                type="button"
                onClick={() => go({ page: 'collections', filter: 'all' })}
                className="hover:text-[#A5634B] transition-colors text-left w-full"
              >
                All Release 01 Pieces
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => go({ page: 'shirts' })}
                className="hover:text-[#A5634B] transition-colors text-left w-full"
              >
                Modern Loose-Fit Shirts
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => go({ page: 'trousers' })}
                className="hover:text-[#A5634B] transition-colors text-left w-full"
              >
                High-Rise Pleated Trousers
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => go({ page: 'collections', filter: 'pair' })}
                className="hover:text-[#A5634B] transition-colors text-left w-full"
              >
                The Pair System
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => go({ page: 'about' })}
                className="hover:text-[#A5634B] transition-colors text-left w-full"
              >
                Brand Story
              </button>
            </li>
          </ul>
        </div>

        <div className="col-span-5">
          <p className="font-display text-sm tracking-[0.2em] text-[#567065] mb-4">
            {activeMenu === 'trousers' ? 'FORMAL TROUSERS' : 'THE SIX SHIRT COLOURWAYS'}
          </p>
          {activeMenu === 'trousers' ? (
            <div className="space-y-4">
              {TROUSER_PRODUCTS.map((trouser) => (
                <button
                  key={trouser.id}
                  type="button"
                  onClick={() => go({ page: 'product', slug: trouser.slug })}
                  className="flex items-start gap-4 text-left group w-full p-3 rounded-[18px] bg-[#F4F2EE] border border-[#D7D4CB] hover:border-[#173D32] transition-colors"
                >
                  <span
                    className="w-8 h-8 shrink-0 border border-[#173D32]/20"
                    style={{ backgroundColor: trouser.colourHex }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-display text-lg tracking-wider text-[#173D32] group-hover:text-[#A5634B] transition-colors">
                      {trouser.name}
                    </p>
                    <p className="text-xs text-[#567065] mt-0.5">{trouser.shortDescription}</p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {SHIRT_PRODUCTS.map((shirt) => (
                <button
                  key={shirt.id}
                  type="button"
                  onClick={() => go({ page: 'product', slug: shirt.slug })}
                  className="flex items-center gap-3 p-2.5 rounded-[18px] text-left border border-transparent hover:border-[#D7D4CB] hover:bg-[#F4F2EE] transition-colors"
                >
                  <span
                    className="w-5 h-5 shrink-0 border border-[#173D32]/20"
                    style={{ backgroundColor: shirt.colourHex }}
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block font-display text-base tracking-[0.12em] text-[#173D32]">
                      {shirt.name}
                    </span>
                    <span className="block text-[11px] text-[#567065] truncate">
                      {shirt.colourName}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="col-span-4">
          <div className="relative aspect-[4/3] rounded-[18px] overflow-hidden bg-[#173D32]">
            <img
              src={
                activeMenu === 'shirts'
                  ? CAMPAIGN_ASSETS.spheres.work
                  : activeMenu === 'trousers'
                  ? CAMPAIGN_ASSETS.spheres.city
                  : CAMPAIGN_ASSETS.editorialDirection
              }
              alt="Baza Vero modern formalwear editorial look"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A1B16]/85 via-[#0A1B16]/25 to-transparent flex flex-col justify-end p-5">
              <p className="font-display text-lg tracking-[0.16em] text-[#EAE6DD]">
                THE SHIRT. THE TROUSER. THE PAIR.
              </p>
              <button
                type="button"
                onClick={() => go({ page: 'collections', filter: 'pair' })}
                className="mt-2 text-xs tracking-[0.18em] uppercase text-[#CEB2A3] hover:text-[#FEFEFE] text-left w-fit"
              >
                Explore The Pair →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
