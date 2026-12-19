import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollPosition(threshold = 48): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}

let activeLenis: Lenis | null = null;

function getFixedHeaderOffset(): number {
  if (typeof document === 'undefined') return 104;
  const header = document.querySelector('header');
  const fixedBar = header?.parentElement;
  if (!fixedBar) return 104;
  const height = Math.round(fixedBar.getBoundingClientRect().height);
  return height > 0 ? height : 104;
}

export function scrollToElement(
  target: string | HTMLElement,
  extraOffset = 0
): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;

  const el =
    typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return false;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const totalOffset = getFixedHeaderOffset() + extraOffset;

  if (activeLenis && !prefersReduced) {
    activeLenis.scrollTo(el, {
      offset: -totalOffset,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    return true;
  }

  const targetTop = Math.max(0, el.getBoundingClientRect().top + window.scrollY - totalOffset);
  window.scrollTo({
    top: targetTop,
    behavior: prefersReduced ? 'auto' : 'smooth',
  });
  return true;
}

export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    activeLenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const rafTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      if (activeLenis === lenis) activeLenis = null;
      gsap.ticker.remove(rafTick);
      lenis.destroy();
    };
  }, [enabled]);
}
