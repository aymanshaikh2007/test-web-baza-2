import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CAMPAIGN_ASSETS } from '../data/products';
import { AppRoute } from './MegaMenu';

interface HeroProps {
  onNavigate: (route: AppRoute) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !imageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { scale: 1.07 },
        { scale: 1, duration: 2.4, ease: 'power2.out' }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="relative w-full min-h-screen flex items-end bg-[#0A1B16] overflow-hidden pt-28"
      aria-label="Hero Campaign"
    >
      <img
        ref={imageRef}
        src={CAMPAIGN_ASSETS.hero}
        alt="Composed Indian man wearing understated modern formalwear against bone plaster walls and deep forest steel framing"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Measured contrast scrim for crisp Bone typography */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0A1B16]/88 via-[#0A1B16]/35 to-[#0A1B16]/25"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 pb-14 md:pb-20">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.28em] uppercase text-[#CEB2A3] mb-3">
            BAZA VERO · INDIA · RELEASE 01
          </p>
          <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl tracking-[0.06em] leading-[0.94] text-[#EAE6DD]">
            MAN MODE ON
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#F4F2EE]/90 leading-relaxed max-w-lg">
            Dress for the work, the decisions and everything ahead.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'collections', filter: 'all' })}
              className="px-7 py-3.5 bg-[#EAE6DD] text-[#173D32] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#FEFEFE] transition-colors whitespace-nowrap shrink-0"
            >
              EXPLORE COLLECTION
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'about' })}
              className="px-7 py-3.5 border border-[#EAE6DD]/65 text-[#EAE6DD] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#173D32] hover:border-[#EAE6DD] transition-colors whitespace-nowrap shrink-0"
            >
              DISCOVER BAZA VERO
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
