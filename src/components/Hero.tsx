import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AppRoute } from './MegaMenu';

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGE = '/assets/aistudio/4R9A7124_25d2dedf.JPG';

interface HeroProps {
  onNavigate: (route: AppRoute) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { scale: 1.03, opacity: 0.9 },
          {
            scale: 1,
            opacity: 1,
            duration: 1.25,
            ease: 'power3.out',
            clearProps: 'opacity',
          }
        );
      }

      if (parallaxRef.current) {
        gsap.fromTo(
          parallaxRef.current,
          { yPercent: -2 },
          {
            yPercent: 2.5,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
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
      aria-label="BAZA VERO Luxury Menswear Campaign Hero"
      className="relative w-full min-h-[100svh] lg:h-screen lg:min-h-[680px] lg:max-h-[1080px] bg-[#F4F2EE] text-[#173D32] overflow-hidden border-b border-[#D7D4CB]"
    >
      {/* Subtle architectural warm bone wash matching the original studio ground */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(90% 85% at 72% 46%, #F3F3EE 0%, #F4F2EE 58%, #EAE6DD 100%)',
        }}
      />

      {/* Full-width Hero Layout: Typography Left, Full Original Model Portrait Right */}
      <div className="relative z-10 w-full h-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col lg:grid lg:grid-cols-12 items-center gap-8 lg:gap-10 pt-16 sm:pt-20 lg:pt-0">
        {/* Left: Editorial Campaign Typography */}
        <div
          ref={contentRef}
          className="w-full lg:col-span-6 xl:col-span-5 flex flex-col justify-center items-start text-left lg:py-16 z-20"
        >
          <p className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#A5634B] mb-4">
            BAZA VERO — THE ART OF PRESENCE
          </p>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.25rem] tracking-[0.06em] leading-[0.92] text-[#173D32]">
            BEYOND THE
            <br />
            ORDINARY.
          </h1>

          <p className="mt-5 text-sm sm:text-base md:text-[17px] text-[#252729]/85 leading-relaxed max-w-md">
            A statement of individuality. Defined by confidence, crafted with intention.
          </p>

          <div className="mt-8 sm:mt-10">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'collections', filter: 'all' })}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-[18px] bg-[#173D32] text-[#EAE6DD] text-xs tracking-[0.24em] uppercase font-medium hover:bg-[#0F2820] transition-colors duration-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A5634B]"
            >
              <span>EXPLORE THE COLLECTION</span>
              <span
                aria-hidden="true"
                className="inline-block text-sm leading-none transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </button>
          </div>
        </div>

        {/* Right: Original Full-Length Model Photograph (4R9A7124) preserved untouched */}
        <div className="w-full lg:col-span-6 xl:col-span-7 flex items-end justify-center lg:justify-end self-stretch min-h-[420px] sm:min-h-[540px] lg:min-h-0">
          <div
            ref={parallaxRef}
            className="relative w-full max-w-[440px] sm:max-w-[500px] lg:max-w-none lg:h-full aspect-[3/4] lg:aspect-auto flex items-end justify-center lg:justify-end will-change-transform"
          >
            <div
              ref={imageWrapRef}
              className="relative w-full h-full flex items-end justify-center lg:justify-end will-change-transform"
            >
              <img
                src={HERO_IMAGE}
                alt="BAZA VERO model wearing a dark forest green button-up shirt, patterned neck scarf, black trousers, black leather loafers, sunglasses, and silver watch"
                width={3000}
                height={4000}
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-contain object-bottom select-none"
              />
              {/* Soft Bone-Light edge feather strictly on outer studio background margin */}
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#F4F2EE] via-[#F4F2EE]/40 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
