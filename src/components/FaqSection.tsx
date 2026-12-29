import React, { useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { scrollToElement } from '../hooks/useScroll';

interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
  hasPlaceholder?: boolean;
}

interface FaqGroup {
  label: string;
  items: FaqItem[];
}

const FAQ_GROUPS: FaqGroup[] = [
  {
    label: 'ORDERS',
    items: [
      {
        id: 'place-order',
        number: '01',
        question: 'How can I place an order?',
        answer:
          'Select your garment and size from our collection (or configure a coordinated Shirt and Trouser Pair), add it to your Shopping Bag, and submit your release request. Final live checkout instructions and launch availability — [Placeholder: brand owner to confirm].',
        hasPlaceholder: true,
      },
      {
        id: 'modify-cancel',
        number: '02',
        question: 'Can I modify or cancel my order after placing it?',
        answer:
          'Official order modification and cancellation rules — [Placeholder: brand owner to add cutoff window and procedure]. For immediate assistance, write to concierge@bazavero.in with your request reference.',
        hasPlaceholder: true,
      },
    ],
  },
  {
    label: 'SHIPPING',
    items: [
      {
        id: 'delivery-locations',
        number: '03',
        question: 'Where does BAZA VERO deliver?',
        answer:
          'BAZA VERO follows an India dispatch framework. Official serviceable regions, pin-code coverage, and any future international shipping options — [Placeholder: brand owner to confirm].',
        hasPlaceholder: true,
      },
      {
        id: 'delivery-time',
        number: '04',
        question: 'How long will my order take to arrive?',
        answer:
          'Official shipping timelines, courier partners, and dispatch terms across India will be published prior to commercial release. [Placeholder: brand owner to add confirmed dispatch and delivery windows].',
        hasPlaceholder: true,
      },
    ],
  },
  {
    label: 'RETURNS & EXCHANGES',
    items: [
      {
        id: 'return-exchange',
        number: '05',
        question: 'Can I return or exchange an item?',
        answer:
          'All garments returned for exchange must remain unworn with original Baza Vero tags attached. Exact return eligibility and size-exchange windows — [Placeholder: brand owner to confirm final return and exchange policy].',
        hasPlaceholder: true,
      },
      {
        id: 'damaged-incorrect',
        number: '06',
        question: 'What should I do if I receive a damaged or incorrect product?',
        answer:
          'Official reporting window, verification steps, and replacement or refund terms — [Placeholder: brand owner to add]. Until published, please contact concierge@bazavero.in with your order details.',
        hasPlaceholder: true,
      },
    ],
  },
  {
    label: 'PRODUCTS & SIZING',
    items: [
      {
        id: 'sizing',
        number: '07',
        question: 'How do I find my correct size?',
        answer:
          'Shirts come in S, M, L, and XL in a modern loose-fit formal silhouette; trousers come in waist sizes 28, 30, 32, 34, and 36. Size guide tables on product pages are currently structural reference placeholders pending final production grading confirmation.',
      },
      {
        id: 'garment-care',
        number: '08',
        question: 'How should I care for my garments?',
        answer:
          'Care instructions are being finalised upon garment tag release. [Placeholder: brand owner to add official fabric care, washing, dry-cleaning, and pressing guidance].',
        hasPlaceholder: true,
      },
    ],
  },
  {
    label: 'PAYMENTS',
    items: [
      {
        id: 'payments',
        number: '09',
        question: 'What payment methods do you accept?',
        answer:
          'Accepted payment methods and checkout gateways — [Placeholder: brand owner to confirm supported options such as UPI, cards, net banking, wallets, or cash on delivery].',
        hasPlaceholder: true,
      },
    ],
  },
  {
    label: 'SUPPORT',
    items: [
      {
        id: 'contact',
        number: '10',
        question: 'How can I contact BAZA VERO?',
        answer:
          'You can reach our studio team in India at concierge@bazavero.in or through the Contact page for sizing, catalogue, shipping, or partnership inquiries. Official support hours and phone details — [Placeholder: brand owner to add if applicable].',
        hasPlaceholder: true,
      },
    ],
  },
];

function PlusMinusIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex items-center justify-center w-5 h-5 shrink-0"
    >
      <span
        className={`absolute w-3.5 h-px bg-current transition-colors duration-300 ${
          isOpen ? 'bg-[#A5634B]' : ''
        }`}
      />
      <span
        className={`absolute w-px h-3.5 bg-current transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? 'scale-y-0 rotate-90 opacity-0' : 'scale-y-100 rotate-0 opacity-100'
        }`}
      />
    </span>
  );
}

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby={`${baseId}-faq-heading`}
      className="w-full bg-[#FEFEFE] text-[#173D32] py-20 sm:py-28 md:py-36 border-b border-[#D7D4CB]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        {/* Editorial Introduction Header */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-display text-xs sm:text-[13px] tracking-[0.28em] uppercase text-[#A5634B] mb-5">
            CUSTOMER CARE / 05
          </p>

          <h2
            id={`${baseId}-faq-heading`}
            className="font-display text-[clamp(3.75rem,10.5vw,9.25rem)] tracking-[0.04em] leading-[0.88] text-[#173D32]"
          >
            QUESTIONS.
            <br />
            ANSWERED.
          </h2>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <p className="text-base sm:text-lg text-[#567065] leading-relaxed max-w-md">
              Everything you need to know before making it yours.
            </p>

            <button
              type="button"
              onClick={() => {
                if (listRef.current) {
                  scrollToElement(listRef.current, 24);
                }
              }}
              className="group inline-flex items-center gap-3 w-fit text-[11px] font-display tracking-[0.28em] uppercase text-[#173D32]/80 hover:text-[#A5634B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A5634B]"
            >
              <span>SCROLL TO EXPLORE</span>
              <span
                aria-hidden="true"
                className="inline-block w-px h-5 bg-current origin-top transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-1"
              />
            </button>
          </div>
        </motion.div>

        {/* Asymmetrical Two-Column Accordion Layout */}
        <div
          ref={listRef}
          className="mt-14 sm:mt-20 pt-12 sm:pt-16 border-t border-[#173D32]/20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left Column: Minimal Editorial Lead */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 lg:sticky lg:top-32 space-y-5"
          >
            <p className="text-lg sm:text-xl text-[#173D32] leading-relaxed max-w-xs">
              Consider this your guide to everything BAZA VERO.
            </p>
            <p className="text-xs tracking-[0.2em] uppercase text-[#567065]">
              INDIA · ESTD 2026
            </p>
          </motion.div>

          {/* Right Column: Vertically Stacked Editorial Accordion */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 space-y-12 sm:space-y-14"
          >
            {FAQ_GROUPS.map((group) => (
              <div key={group.label}>
                <p className="font-display text-xs tracking-[0.28em] uppercase text-[#A5634B] mb-3">
                  {group.label}
                </p>

                <div className="border-t border-[#173D32]/20">
                  {group.items.map((item) => {
                    const isOpen = openId === item.id;
                    const triggerId = `${baseId}-trigger-${item.id}`;
                    const panelId = `${baseId}-panel-${item.id}`;

                    return (
                      <div key={item.id} className="border-b border-[#173D32]/20">
                        <button
                          id={triggerId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => handleToggle(item.id)}
                          className="group w-full py-5 sm:py-6 min-h-[60px] flex items-center justify-between gap-6 text-left cursor-pointer transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#A5634B]"
                        >
                          <span className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                            <span className="text-[11px] font-display tracking-[0.2em] text-[#567065] tabular-nums shrink-0">
                              {item.number}
                            </span>
                            <span
                              className={`text-base sm:text-[18px] leading-snug transition-colors duration-300 ${
                                isOpen
                                  ? 'text-[#A5634B]'
                                  : 'text-[#173D32] group-hover:text-[#A5634B]'
                              }`}
                            >
                              {item.question}
                            </span>
                          </span>

                          <span
                            className={`transition-colors duration-300 ${
                              isOpen
                                ? 'text-[#A5634B]'
                                : 'text-[#173D32] group-hover:text-[#A5634B]'
                            }`}
                          >
                            <PlusMinusIcon isOpen={isOpen} />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              id={panelId}
                              role="region"
                              aria-labelledby={triggerId}
                              initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="pl-8 sm:pl-10 pr-6 pb-6 sm:pb-7">
                                <p className="text-sm sm:text-[15px] text-[#567065] leading-relaxed max-w-2xl">
                                  {item.answer}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
