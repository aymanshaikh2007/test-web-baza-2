import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CAMPAIGN_ASSETS } from '../data/products';
import { AppRoute } from './MegaMenu';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onNavigate: (route: AppRoute) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !imageRef.current) return;

    const ctx = gsap.context(() => {
      // Subtle scroll parallax on the full-screen hero photograph
      gsap.fromTo(
        imageRef.current,
        { yPercent: -5, scale: 1.08 },
        {
          yPercent: 5,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );

      // Smooth editorial entrance animation for headline and CTAs
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-end bg-[#0A1B16] overflow-hidden border-b border-[#0F2820]"
      aria-label="BAZA VERO Cinematic Brand Introduction"
    >
      <img
        ref={imageRef}
        src={CAMPAIGN_ASSETS.hero}
        alt="Composed Indian man wearing understated modern formalwear against bone plaster walls and deep forest steel framing"
        referrerPolicy="no-referrer"
        className="absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-center will-change-transform"
      />

      {/* Measured architectural contrast scrim for crisp Bone typography */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0A1B16]/90 via-[#0A1B16]/40 to-[#0A1B16]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0A1B16]/65 via-[#0A1B16]/20 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 pb-16 sm:pb-20 md:pb-24 pt-32">
        <div ref={contentRef} className="max-w-2xl">
          <p className="text-xs tracking-[0.28em] uppercase text-[#CEB2A3] mb-4">
            BAZA VERO · INDIA · ESTD 2026
          </p>
          <h1 className="font-display text-6xl sm:text-7xl lg:text-[6.25rem] tracking-[0.06em] leading-[0.92] text-[#EAE6DD]">
            MAN MODE ON.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-[#F4F2EE]/90 leading-relaxed max-w-xl">
            Dress for the work, the decisions and everything ahead. Your wardrobe. Your presence.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'collections', filter: 'all' })}
              className="px-7 py-3.5 rounded-[18px] bg-[#EAE6DD] text-[#173D32] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#FEFEFE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              SHOP NOW
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'about' })}
              className="px-7 py-3.5 rounded-[18px] border border-[#EAE6DD]/65 text-[#EAE6DD] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#173D32] hover:border-[#EAE6DD] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              DISCOVER BAZA VERO
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
