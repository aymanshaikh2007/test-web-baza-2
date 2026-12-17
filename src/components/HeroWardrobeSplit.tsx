import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CAMPAIGN_ASSETS } from '../data/products';
import { InteractiveWardrobe } from './InteractiveWardrobe';
import { AppRoute } from './MegaMenu';

interface HeroWardrobeSplitProps {
  onNavigate: (route: AppRoute) => void;
}

/**
 * Unified first-screen split composition:
 * - Left (52% desktop): Cinematic Indian male model Hero ("MAN MODE ON.", brand statement, "SHOP NOW")
 * - Right (48% desktop / directly underneath on mobile): Interactive BAZA VERO Wardrobe Showroom Rail
 */
export function HeroWardrobeSplit({ onNavigate }: HeroWardrobeSplitProps) {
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
        { scale: 1, duration: 2.6, ease: 'power2.out' }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      aria-label="Hero and Interactive Wardrobe"
      className="w-full pt-[96px] md:pt-[104px] bg-[#EAE6DD] border-b border-[#D7D4CB]"
    >
      <div className="w-full min-h-[calc(100vh-96px)] md:min-h-[calc(100vh-104px)] lg:h-[calc(100vh-104px)] lg:min-h-[620px] lg:max-h-[900px] grid grid-cols-1 lg:grid-cols-[52fr_48fr]">
        {/* LEFT SIDE: Cinematic Hero (52%) */}
        <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-0 h-full flex items-end bg-[#0A1B16] overflow-hidden">
          <img
            ref={imageRef}
            src={CAMPAIGN_ASSETS.hero}
            alt="Indian male model wearing Baza Vero understated formalwear in a warm bone and deep forest architectural courtyard"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Measured contrast scrim preserving Bone typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A1B16]/90 via-[#0A1B16]/35 to-[#0A1B16]/20"
          />

          <div className="relative z-10 w-full px-6 sm:px-10 lg:px-12 pb-10 sm:pb-12 lg:pb-14 max-w-xl">
            <p className="text-[11px] tracking-[0.28em] uppercase text-[#CEB2A3] mb-3">
              BAZA VERO · INDIA · ESTD 2026
            </p>
            <h1 className="font-display text-6xl sm:text-7xl xl:text-[5.25rem] tracking-[0.06em] leading-[0.93] text-[#EAE6DD]">
              MAN MODE ON.
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#F4F2EE]/90 leading-relaxed max-w-md">
              Dress for the work, the decisions and everything ahead. Your wardrobe. Your presence.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'collections', filter: 'all' })}
                className="px-7 py-3.5 bg-[#EAE6DD] text-[#173D32] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#FEFEFE] transition-colors whitespace-nowrap shrink-0"
              >
                SHOP NOW
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'about' })}
                className="px-6 py-3.5 border border-[#EAE6DD]/65 text-[#EAE6DD] text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#173D32] hover:border-[#EAE6DD] transition-colors whitespace-nowrap shrink-0"
              >
                DISCOVER BAZA VERO
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: Interactive Showroom Wardrobe (48%) */}
        <div className="h-full min-h-[480px] lg:min-h-0 border-t lg:border-t-0 lg:border-l border-[#D7D4CB]">
          <InteractiveWardrobe onNavigate={onNavigate} />
        </div>
      </div>
    </section>
  );
}
