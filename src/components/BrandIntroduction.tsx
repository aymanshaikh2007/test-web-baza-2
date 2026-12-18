import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CAMPAIGN_ASSETS } from '../data/products';
import { AppRoute } from './MegaMenu';

gsap.registerPlugin(ScrollTrigger);

interface BrandIntroductionProps {
  onNavigate: (route: AppRoute) => void;
}

export function BrandIntroduction({ onNavigate }: BrandIntroductionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !imageWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: 'inset(8% 0% 8% 0%)', opacity: 0.9 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#EAE6DD] text-[#173D32] py-20 md:py-28 border-b border-[#D7D4CB]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs tracking-[0.26em] uppercase text-[#A5634B] mb-4">
            01 · PHILOSOPHY
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-[0.04em] leading-[0.98] text-[#173D32]">
            THE MOMENT YOU SWITCH ON.
          </h2>
          <p className="mt-6 text-base sm:text-lg text-[#252729] leading-relaxed max-w-xl">
            Baza Vero creates modern formalwear for men who show up, take responsibility and move with purpose.
          </p>
          <p className="mt-4 text-sm sm:text-base text-[#567065] leading-relaxed max-w-xl">
            Clean silhouettes. Considered details. A composed presence.
          </p>

          <div className="mt-10 pt-8 border-t border-[#D7D4CB] flex flex-wrap items-center gap-8">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'about' })}
              className="text-xs tracking-[0.22em] uppercase font-medium text-[#173D32] border-b border-[#173D32] pb-1 hover:text-[#A5634B] hover:border-[#A5634B] transition-colors"
            >
              Read Our Story
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'collections', filter: 'pair' })}
              className="text-xs tracking-[0.22em] uppercase font-medium text-[#567065] hover:text-[#173D32] transition-colors"
            >
              View The Pair Concept →
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 flex items-stretch">
          <div
            ref={imageWrapRef}
            className="w-full aspect-[3/4] lg:aspect-auto lg:min-h-[560px] rounded-[18px] overflow-hidden bg-[#D7D4CB]"
          >
            <img
              src={CAMPAIGN_ASSETS.brandIntro}
              alt="South Asian man in modern formalwear adjusting his cuff beside a forest-green architectural doorway"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
