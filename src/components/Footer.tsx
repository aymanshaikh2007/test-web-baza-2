import React from 'react';
import { BazaVeroLogo } from './BazaVeroLogo';
import { AppRoute } from './MegaMenu';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="w-full bg-[#173D32] text-[#EAE6DD] pt-16 pb-12 border-t border-[#0F2820]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#567065]/35">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home' })}
              aria-label="BAZA VERO Home"
            >
              <BazaVeroLogo variant="reverse" size="md" showEstd={true} />
            </button>
            <p className="text-sm text-[#D7D4CB] leading-relaxed max-w-xs">
              Modern Indian men’s formalwear. Loose-fit formal shirts and high-rise pleated trousers.
            </p>
            <p className="font-display text-sm tracking-[0.26em] text-[#CEB2A3]">
              MAN MODE ON
            </p>
          </div>

          {/* Wardrobe Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base tracking-[0.18em] text-[#CEB2A3] mb-4">
              WARDROBE
            </h3>
            <ul className="space-y-3 text-sm text-[#D7D4CB]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'collections', filter: 'all' })}
                  className="hover:text-[#FEFEFE] transition-colors"
                >
                  Collections
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shirts' })}
                  className="hover:text-[#FEFEFE] transition-colors"
                >
                  Shirts
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'trousers' })}
                  className="hover:text-[#FEFEFE] transition-colors"
                >
                  Trousers
                </button>
              </li>
            </ul>
          </div>

          {/* Brand Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base tracking-[0.18em] text-[#CEB2A3] mb-4">
              BAZA VERO
            </h3>
            <ul className="space-y-3 text-sm text-[#D7D4CB]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'about' })}
                  className="hover:text-[#FEFEFE] transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'contact' })}
                  className="hover:text-[#FEFEFE] transition-colors"
                >
                  Contact
                </button>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#FEFEFE] transition-colors inline-block"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>

          {/* Client Care Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base tracking-[0.18em] text-[#CEB2A3] mb-4">
              CLIENT CARE
            </h3>
            <ul className="space-y-3 text-sm text-[#D7D4CB]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'policy', topic: 'shipping' })}
                  className="hover:text-[#FEFEFE] transition-colors text-left"
                >
                  Shipping Information
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'policy', topic: 'returns' })}
                  className="hover:text-[#FEFEFE] transition-colors text-left"
                >
                  Returns and Exchanges
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'policy', topic: 'privacy' })}
                  className="hover:text-[#FEFEFE] transition-colors text-left"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'policy', topic: 'terms' })}
                  className="hover:text-[#FEFEFE] transition-colors text-left"
                >
                  Terms and Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#C5C1BA]">
          <p>Copyright 2026 Baza Vero.</p>
          <p className="tracking-[0.18em] uppercase">India · ESTD 2026</p>
        </div>
      </div>
    </footer>
  );
}
