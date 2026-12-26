import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const EAGLE_LOGO_SRC = '/assets/aistudio/Dark-Favicon-transparent_acb6921e.png';
const TAGLINE = 'MAN MODE ON.';
const TAGLINE_CHARS = Array.from(TAGLINE);

/**
 * Progressive camera-dolly easing curve: starts almost imperceptibly slow
 * so the emblem stays recognisable, then builds smooth, continuous momentum.
 */
function cameraDollyEase(t: number): number {
  return Math.pow(t, 2.2);
}

/**
 * Computes a zoom scale guaranteed to carry the eagle emblem beyond
 * all four viewport edges across desktop, tablet, and mobile screens.
 */
function computeEdgeClearingScale(logoBoxWidth: number, logoBoxHeight: number): number {
  const vw = window.innerWidth || 1280;
  const vh = window.innerHeight || 720;
  const safeW = Math.max(120, logoBoxWidth);
  const safeH = Math.max(120, logoBoxHeight);
  // Visible eagle spans ~37% horizontally and ~63% vertically inside the 4096x4096 PNG
  const scaleX = vw / (safeW * 0.3);
  const scaleY = vh / (safeH * 0.45);
  return Math.min(34, Math.max(18, Math.max(scaleX, scaleY) * 2.15));
}

export function Loader() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return false;
    return true;
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const forestBgRef = useRef<HTMLDivElement>(null);
  const logoZoomRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const charRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    if (!visible || !rootRef.current || !logoZoomRef.current) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const ctx = gsap.context(() => {
      const logoRect = logoZoomRef.current?.getBoundingClientRect();
      const targetZoomScale = computeEdgeClearingScale(
        logoRect?.width ?? 320,
        logoRect?.height ?? 320
      );
      const chars = charRefs.current.filter((el): el is HTMLSpanElement => Boolean(el));

      // Initial GPU-composited states (pure black opening, zero layout thrash)
      gsap.set(forestBgRef.current, { opacity: 0 });
      gsap.set(logoZoomRef.current, {
        opacity: 0,
        scale: 0.91,
        transformOrigin: '47.6% 50.5%',
      });
      gsap.set(taglineRef.current, {
        opacity: 0,
        scale: 1.035,
        transformOrigin: 'center center',
      });
      gsap.set(chars, {
        opacity: 0,
        x: -10,
      });

      const tl = gsap.timeline({
        defaults: { force3D: true },
        onComplete: () => {
          document.body.style.overflow = prevOverflow;
          setVisible(false);
        },
      });

      // 1. Pure black opening hold (0.00s -> 0.45s)
      tl.to({}, { duration: 0.45 });

      // 2. Smooth black -> Forest Night (#0A1B16) transition (0.45s -> 1.40s)
      tl.to(
        forestBgRef.current,
        {
          opacity: 1,
          duration: 0.95,
          ease: 'power2.inOut',
        },
        0.45
      )
        // 3. Smooth eagle emblem reveal with gentle scale settle (0.55s -> 1.70s)
        .to(
          logoZoomRef.current,
          {
            opacity: 1,
            scale: 1,
            duration: 1.15,
            ease: 'power3.out',
          },
          0.55
        )
        // Match root canvas background to #0A1B16 once Forest Night layer is opaque so exit never flashes black
        .set(rootRef.current, { backgroundColor: '#0A1B16' }, 1.42);

      // 4. Recognition hold (1.70s -> 2.45s)
      // 5. Slow, continuous monumental camera zoom into eagle emblem (2.45s -> 5.45s = 3.0s)
      tl.to(
        logoZoomRef.current,
        {
          scale: targetZoomScale,
          duration: 3.0,
          ease: cameraDollyEase,
        },
        2.45
      );

      // 6. Natural dissolve: gradually fade the enlarged eagle straight into #0A1B16 (3.95s -> 5.35s)
      tl.to(
        logoZoomRef.current,
        {
          opacity: 0,
          duration: 1.4,
          ease: 'power2.inOut',
        },
        3.95
      );

      // 7. Overlapping climax reveal of MAN MODE ON. (4.85s -> 6.10s) — zero blank gap
      tl.to(
        taglineRef.current,
        {
          opacity: 1,
          scale: 1,
          duration: 1.25,
          ease: 'power3.out',
        },
        4.85
      ).to(
        chars,
        {
          opacity: 1,
          x: 0,
          duration: 0.72,
          stagger: 0.055,
          ease: 'power3.out',
        },
        4.88
      );

      // 8. Poised hold on completed brand statement (6.10s -> 6.90s)
      // 9. Seamless fade into existing BAZA VERO homepage hero (6.90s -> 7.75s)
      tl.to(
        rootRef.current,
        {
          opacity: 0,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        6.9
      );
    }, rootRef);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label="BAZA VERO — Man Mode On"
      className="fixed inset-0 z-[100] bg-[#000000] overflow-hidden select-none"
    >
      {/* Persistent Forest Night (#0A1B16) canvas */}
      <div
        ref={forestBgRef}
        aria-hidden="true"
        className="absolute inset-0 bg-[#0A1B16]"
      />

      {/* Centered Eagle Emblem Stage (dissolves directly into #0A1B16 at zoom peak) */}
      <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none px-6">
        <div
          ref={logoZoomRef}
          className="relative w-[250px] h-[250px] sm:w-[320px] sm:h-[320px] md:w-[380px] md:h-[380px] lg:w-[420px] lg:h-[420px] max-w-[78vw] max-h-[62vh] aspect-square shrink-0 will-change-transform"
        >
          <img
            src={EAGLE_LOGO_SRC}
            alt="BAZA VERO Eagle Emblem"
            width={4096}
            height={4096}
            draggable={false}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="w-full h-full object-contain block pointer-events-none"
          />
        </div>
      </div>

      {/* Overlapping Brand Statement: GPU-composited left-to-right letter reveal */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none px-6">
        <p
          ref={taglineRef}
          aria-label={TAGLINE}
          className="font-display font-bold uppercase tracking-[0.26em] text-[#EAE6DD] text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-none whitespace-nowrap text-center will-change-transform"
        >
          {TAGLINE_CHARS.map((char, idx) => (
            <span
              key={idx}
              ref={(el) => {
                charRefs.current[idx] = el;
              }}
              aria-hidden="true"
              className={`inline-block will-change-transform${char === '.' ? ' text-[#252729]' : ''}`}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
