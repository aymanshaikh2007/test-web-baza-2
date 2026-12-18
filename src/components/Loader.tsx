import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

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

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A1B16] text-[#EAE6DD]"
          aria-live="polite"
          aria-label="Loading Baza Vero"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <span className="relative block overflow-hidden select-none w-[228px] sm:w-[276px] md:w-[320px] max-w-[78vw] aspect-[3121/1235]">
              <img
                src="/assets/aistudio/Dark-2-transparent_2b616e0d.png"
                alt="BAZA VERO — ESTD 2026"
                draggable={false}
                loading="eager"
                decoding="sync"
                className="absolute max-w-none w-[131.24%] h-[331.66%] -left-[15.92%] -top-[113.12%] pointer-events-none"
              />
            </span>
            <p className="font-display text-2xl tracking-[0.28em] text-[#EAE6DD]">
              MAN MODE ON
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
