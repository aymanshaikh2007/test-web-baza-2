import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CAMPAIGN_ASSETS } from '../data/products';
import { DETAIL_HIGHLIGHTS, SPHERE_SCENES } from '../data/collections';
import { PacificBazaMark } from './BazaVeroLogo';
import { AppRoute } from './MegaMenu';

gsap.registerPlugin(ScrollTrigger);

interface EditorialSectionProps {
  onNavigate: (route: AppRoute) => void;
}

export function EditorialCampaign() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[76vh] bg-[#0F2820] text-[#EAE6DD] flex items-end overflow-hidden"
    >
      <img
        ref={bgRef}
        src={CAMPAIGN_ASSETS.editorialDirection}
        alt="Indian man walking down a forest-green colonnade wearing understated formal shirt and pleated trousers"
        referrerPolicy="no-referrer"
        loading="lazy"
        className="absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-center"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0A1B16]/90 via-[#0A1B16]/35 to-[#0A1B16]/30"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 py-16 md:py-24">
        <p className="text-xs tracking-[0.26em] uppercase text-[#CEB2A3] mb-3">
          05 · CAMPAIGN
        </p>
        <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-[0.05em] leading-[0.95] text-[#EAE6DD] max-w-2xl">
          MAN WITH DIRECTION.
        </h2>
        <p className="mt-5 text-base sm:text-lg text-[#F4F2EE]/90 leading-relaxed max-w-xl">
          Every step has somewhere to go. Dress for the work, the decisions and everything ahead.
        </p>
      </div>
    </section>
  );
}

export function SpheresSection() {
  return (
    <section className="w-full bg-[#EAE6DD] text-[#173D32] py-20 md:py-28 border-b border-[#D7D4CB]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#A5634B] mb-3">
              06 · VERSATILITY
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-[0.05em] leading-[0.96]">
              ONE PAIR, DIFFERENT SPHERES
            </h2>
          </div>
          <p className="text-sm text-[#567065] max-w-md leading-relaxed">
            Built to hold the same composure across workspaces, city streets, and late evening spaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {SPHERE_SCENES.map((scene) => (
            <article key={scene.index} className="flex flex-col rounded-[18px] overflow-hidden bg-[#F4F2EE] border border-[#D7D4CB]">
              <div className="aspect-[4/3] overflow-hidden bg-[#D7D4CB]">
                <img
                  src={scene.image}
                  alt={scene.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs tracking-[0.22em] uppercase text-[#A5634B] tabular-nums">
                    {scene.index} — {scene.title}
                  </p>
                  <h3 className="mt-2 font-display text-2xl tracking-[0.08em] text-[#173D32]">
                    {scene.environment}
                  </h3>
                  <p className="mt-3 text-sm text-[#252729] leading-relaxed">
                    {scene.caption}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductDetailHighlights() {
  const [activeId, setActiveId] = useState(DETAIL_HIGHLIGHTS[0].id);
  const activeDetail =
    DETAIL_HIGHLIGHTS.find((d) => d.id === activeId) ?? DETAIL_HIGHLIGHTS[0];

  return (
    <section className="w-full bg-[#F4F2EE] text-[#173D32] py-20 md:py-28 border-b border-[#D7D4CB]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="mb-12">
          <p className="text-xs tracking-[0.26em] uppercase text-[#A5634B] mb-3">
            07 · GARMENT ARCHITECTURE
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-[0.05em] leading-[0.96]">
            PRODUCT DETAIL HIGHLIGHTS
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Interactive Architectural Silhouette Diagram */}
          <div className="lg:col-span-6 rounded-[18px] bg-[#EAE6DD] border border-[#D7D4CB] p-6 sm:p-10">
            <div className="flex items-center justify-between text-xs tracking-[0.18em] uppercase text-[#567065] mb-6">
              <span>PROPORTION SCHEMATIC</span>
              <span>{activeDetail.garment}</span>
            </div>

            <div className="relative mx-auto max-w-[340px] aspect-[3/4]">
              <svg viewBox="0 0 300 400" className="w-full h-full" aria-hidden="true">
                {/* Shirt upper elevation */}
                <path
                  d="M84 44 L120 26 L150 40 L180 26 L216 44 L262 146 L236 158 L210 92 L208 214 L92 214 L90 92 L64 158 L38 146 Z"
                  fill="#173D32"
                  opacity={activeDetail.garment === 'Trouser' ? 0.3 : 0.92}
                />
                {/* Collar & Placket lines */}
                <path d="M120 26 L104 60 L146 46 Z" fill="#0F2820" />
                <path d="M180 26 L196 60 L154 46 Z" fill="#0F2820" />
                <line x1="150" y1="44" x2="150" y2="214" stroke="#EAE6DD" strokeWidth="1.2" opacity="0.55" />

                {/* High-rise pleated trouser lower elevation */}
                <path
                  d="M94 214 L206 214 L218 386 L166 386 L150 282 L134 386 L82 386 Z"
                  fill="#252729"
                  opacity={activeDetail.garment === 'Shirt' ? 0.35 : 0.94}
                />
                {/* Waistband & Pleat lines */}
                <rect x="94" y="214" width="112" height="16" fill="#0A1B16" />
                <line x1="120" y1="230" x2="114" y2="288" stroke="#EAE6DD" strokeWidth="1.2" opacity="0.55" />
                <line x1="180" y1="230" x2="186" y2="288" stroke="#EAE6DD" strokeWidth="1.2" opacity="0.55" />
              </svg>

              {DETAIL_HIGHLIGHTS.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-label={`Inspect ${item.title}`}
                    style={{ left: `${item.anchorX}%`, top: `${item.anchorY}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-[11px] font-medium tabular-nums border transition-all ${
                      isActive
                        ? 'bg-[#A5634B] text-[#FEFEFE] border-[#FEFEFE] scale-110'
                        : 'bg-[#EAE6DD] text-[#173D32] border-[#173D32] hover:bg-[#173D32] hover:text-[#EAE6DD]'
                    }`}
                  >
                    {item.index}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 7 Interactive Detail Selectors */}
          <div className="lg:col-span-6 space-y-3">
            {DETAIL_HIGHLIGHTS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left p-5 rounded-[18px] border transition-colors ${
                    isActive
                      ? 'bg-[#173D32] text-[#EAE6DD] border-[#173D32]'
                      : 'bg-[#EAE6DD] text-[#173D32] border-[#D7D4CB] hover:border-[#173D32]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-xl tracking-[0.08em]">
                      {item.index} · {item.title}
                    </span>
                    <span
                      className={`text-[11px] tracking-[0.18em] uppercase ${
                        isActive ? 'text-[#CEB2A3]' : 'text-[#567065]'
                      }`}
                    >
                      {item.garment}
                    </span>
                  </div>
                  {isActive && (
                    <div className="mt-3 pt-3 border-t border-[#567065]/40 space-y-2">
                      <p className="text-sm text-[#F4F2EE] leading-relaxed">{item.summary}</p>
                      <p className="text-xs text-[#C5C1BA]">{item.specNote}</p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BrandStory({ onNavigate }: EditorialSectionProps) {
  return (
    <section className="w-full bg-[#0A1B16] text-[#EAE6DD] py-24 md:py-32">
      <div className="max-w-[960px] mx-auto px-6 sm:px-10 text-center">
        <div className="flex justify-center mb-8">
          <PacificBazaMark color="#EAE6DD" className="w-10 h-12" />
        </div>
        <p className="text-xs tracking-[0.28em] uppercase text-[#CEB2A3] mb-4">
          08 · BRAND STORY
        </p>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-[0.06em] leading-[0.98] text-[#EAE6DD]">
          A DIFFERENT WAY TO SHOW UP.
        </h2>
        <p className="mt-8 text-base sm:text-lg text-[#D7D4CB] leading-relaxed max-w-2xl mx-auto">
          Baza Vero takes its name from the Pacific Baza bird, representing a calm, alert and capable presence.
        </p>
        <p className="mt-4 text-base sm:text-lg text-[#EAE6DD] leading-relaxed max-w-2xl mx-auto">
          The brand is built around readiness, not heritage.
        </p>
        <div className="mt-10">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'about' })}
            className="px-7 py-3.5 rounded-[18px] border border-[#EAE6DD]/60 text-[#EAE6DD] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#173D32] hover:border-[#EAE6DD] transition-colors"
          >
            DISCOVER BAZA VERO
          </button>
        </div>
      </div>
    </section>
  );
}
