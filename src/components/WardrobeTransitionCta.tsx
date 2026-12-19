import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { scrollToElement } from '../hooks/useScroll';

const TARGET_SECTION_SELECTOR = '#the-pair';

export function WardrobeTransitionCta() {
  const prefersReduced = useReducedMotion();

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToElement(TARGET_SECTION_SELECTOR);
  };

  return (
    <section
      aria-label="Explore next chapter"
      className="w-full bg-[#EAE6DD] text-[#173D32] border-t border-b border-[#D7D4CB]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-10 sm:py-12 md:py-14">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center gap-4 sm:gap-5"
        >
          <p className="font-display text-2xl sm:text-3xl md:text-[2.25rem] tracking-[0.12em] leading-[1.08] text-[#173D32]">
            DONE ADMIRING? THERE&apos;S MORE.
          </p>

          <a
            href={TARGET_SECTION_SELECTOR}
            onClick={handleClick}
            className="group relative inline-flex items-center gap-2 pb-1.5 text-xs sm:text-[13px] tracking-[0.24em] uppercase font-medium text-[#173D32] hover:text-[#A5634B] transition-colors duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A5634B]"
          >
            <span>EXPLORE THE NEXT CHAPTER</span>
            <span
              aria-hidden="true"
              className="inline-block text-sm leading-none transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-0.5"
            >
              ↗
            </span>
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 bottom-0 h-px bg-[#173D32]/35"
            />
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 bottom-0 h-px bg-[#A5634B] origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
