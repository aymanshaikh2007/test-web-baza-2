import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ALL_PRODUCTS, Product } from '../data/products';
import { computeRailPositions, stepGarmentIndex, stepPendulum } from '../utils/wardrobe';
import { HangingGarmentSvg } from './HangingGarmentSvg';
import { AppRoute } from './MegaMenu';

interface InteractiveWardrobeProps {
  onNavigate: (route: AppRoute) => void;
}

export function InteractiveWardrobe({ onNavigate }: InteractiveWardrobeProps) {
  const railAreaRef = useRef<HTMLDivElement>(null);
  const swipeStartRef = useRef<{ x: number; lastX: number } | null>(null);
  const swingRefs = useRef<Array<HTMLDivElement | null>>([]);
  const anglesRef = useRef<Array<{ angle: number; velocity: number }>>(
    ALL_PRODUCTS.map(() => ({ angle: 0, velocity: 0 }))
  );
  const rafRunningRef = useRef(false);
  const lastFrameRef = useRef(0);

  const [containerWidth, setContainerWidth] = useState(640);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [viewSide, setViewSide] = useState<'front' | 'back'>('front');

  const activeIndex = hoveredIndex !== null ? hoveredIndex : selectedIndex;
  const activeProduct: Product = ALL_PRODUCTS[activeIndex] ?? ALL_PRODUCTS[0];

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Measure wardrobe rail container width responsively
  useEffect(() => {
    const el = railAreaRef.current;
    if (!el) return;
    const updateWidth = () => {
      const w = el.clientWidth;
      if (w > 0) setContainerWidth(w);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const garmentHeight = containerWidth < 460 ? 220 : containerWidth < 620 ? 265 : 310;
  const frontWidth = Math.round(garmentHeight * 0.72);
  const sideWidth = Math.round(garmentHeight * 0.31);

  const layout = useMemo(
    () =>
      computeRailPositions({
        containerWidth,
        garmentCount: ALL_PRODUCTS.length,
        frontWidth,
        sideWidth,
        activeIndex,
      }),
    [containerWidth, frontWidth, sideWidth, activeIndex]
  );

  // Pendulum swing animation loop
  const kickPendulum = useCallback(() => {
    if (prefersReduced || rafRunningRef.current) return;
    rafRunningRef.current = true;
    lastFrameRef.current = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastFrameRef.current) / 1000 || 0.016;
      lastFrameRef.current = now;
      let anyMoving = false;

      anglesRef.current.forEach((st, idx) => {
        const next = stepPendulum(st, dt);
        anglesRef.current[idx] = next;
        const node = swingRefs.current[idx];
        if (node) {
          node.style.transform = `rotate(${next.angle.toFixed(3)}deg)`;
        }
        if (next.angle !== 0 || next.velocity !== 0) {
          anyMoving = true;
        }
      });

      if (anyMoving) {
        requestAnimationFrame(tick);
      } else {
        rafRunningRef.current = false;
      }
    };

    requestAnimationFrame(tick);
  }, [prefersReduced]);

  const impulseGarment = useCallback(
    (index: number, strength: number) => {
      if (prefersReduced) return;
      if (anglesRef.current[index]) {
        anglesRef.current[index].velocity += strength;
      }
      kickPendulum();
    },
    [kickPendulum, prefersReduced]
  );

  // Subtle entrance swing when first mounted
  useEffect(() => {
    if (prefersReduced) return;
    ALL_PRODUCTS.forEach((_, idx) => {
      anglesRef.current[idx].velocity = (idx % 2 === 0 ? 1 : -1) * (10 + idx * 1.5);
    });
    kickPendulum();
  }, [kickPendulum, prefersReduced]);

  const handleSelectGarment = (idx: number) => {
    if (idx !== selectedIndex) {
      const dir = idx > selectedIndex ? 1 : -1;
      setSelectedIndex(idx);
      setViewSide('front');
      impulseGarment(idx, dir * 16);
    }
  };

  const handleStep = (delta: number) => {
    const nextIdx = stepGarmentIndex(selectedIndex, delta, ALL_PRODUCTS.length);
    setSelectedIndex(nextIdx);
    setHoveredIndex(null);
    setViewSide('front');
    impulseGarment(nextIdx, delta * 18);
  };

  const handleSideToggle = (side: 'front' | 'back') => {
    if (side === viewSide) return;
    setViewSide(side);
    impulseGarment(activeIndex, side === 'back' ? 12 : -12);
  };

  // Pointer/swipe brushing across the rail
  const handleRailPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && Math.abs(e.movementX) > 0) {
      const rect = e.currentTarget.getBoundingClientRect();
      const pointerX = e.clientX - rect.left;
      layout.items.forEach((pos, idx) => {
        const dist = Math.abs(pointerX - pos.centerX);
        if (dist < frontWidth * 0.85) {
          impulseGarment(idx, e.movementX * 0.28 * (1 - dist / (frontWidth * 0.85)));
        }
      });
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    swipeStartRef.current = { x: t.clientX, lastX: t.clientX };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current) return;
    const t = e.touches[0];
    const dx = t.clientX - swipeStartRef.current.lastX;
    swipeStartRef.current.lastX = t.clientX;
    if (Math.abs(dx) > 2) {
      impulseGarment(activeIndex, dx * 0.45);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current) return;
    const t = e.changedTouches[0];
    const totalDx = t.clientX - swipeStartRef.current.x;
    swipeStartRef.current = null;
    if (Math.abs(totalDx) > 36) {
      handleStep(totalDx < 0 ? 1 : -1);
    }
  };

  return (
    <section
      aria-label="Interactive Showroom Wardrobe"
      className="relative w-full h-full flex flex-col justify-between overflow-hidden select-none text-[#173D32]"
      style={{
        background:
          'radial-gradient(115% 88% at 50% 42%, #F4F2EE 0%, #EAE6DD 64%, #DDD8CD 100%)',
      }}
    >
      {/* Top Showroom Header */}
      <div className="px-6 sm:px-9 pt-6 sm:pt-7 flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] tracking-[0.26em] uppercase text-[#A5634B]">
            SHOWROOM RAIL · RELEASE 01
          </p>
          <h2 className="mt-1 font-display text-2xl sm:text-3xl tracking-[0.06em] leading-none text-[#173D32]">
            YOUR WARDROBE. YOUR PRESENCE.
          </h2>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Previous wardrobe garment"
            className="w-10 h-10 border border-[#173D32]/30 bg-[#F4F2EE]/80 flex items-center justify-center hover:bg-[#173D32] hover:text-[#EAE6DD] transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Next wardrobe garment"
            className="w-10 h-10 border border-[#173D32]/30 bg-[#F4F2EE]/80 flex items-center justify-center hover:bg-[#173D32] hover:text-[#EAE6DD] transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Clothing Rail & Hanging Garments */}
      <div
        ref={railAreaRef}
        onPointerMove={handleRailPointerMove}
        onMouseLeave={() => setHoveredIndex(null)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative w-full flex-1 min-h-[310px] sm:min-h-[370px] flex items-center overflow-hidden touch-pan-y"
        role="list"
        aria-label="Hanging Baza Vero garments"
      >
        {/* Wall-mounted Brushed Metallic Rail */}
        <div
          aria-hidden="true"
          style={{
            left: `${layout.railLeft}px`,
            width: `${layout.railWidth}px`,
            top: '56px',
          }}
          className="absolute h-[7px] rounded-full z-0 pointer-events-none"
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background:
                'linear-gradient(180deg, #FEFEFE 0%, #EAE6DD 20%, #9E9B94 48%, #5F5E59 68%, #A8A59E 88%, #77746E 100%)',
              boxShadow: '0 2px 3px rgba(10,27,22,0.22), 0 18px 16px -10px rgba(10,27,22,0.25)',
            }}
          />
          {/* Left & Right Wall Brackets with Screws */}
          <span
            className="absolute left-3 -top-[10px] w-[14px] h-[27px] rounded-[2px] border border-[#567065]/30"
            style={{
              background:
                'radial-gradient(circle at 50% 22%, #474743 0 1.4px, #F4F2EE 1.8px 2.5px, transparent 3px), radial-gradient(circle at 50% 78%, #474743 0 1.4px, #F4F2EE 1.8px 2.5px, transparent 3px), linear-gradient(90deg, #9C9A93, #E6E3DC 45%, #8D8B84)',
              boxShadow: '0 4px 6px -2px rgba(10,27,22,0.32)',
            }}
          />
          <span
            className="absolute right-3 -top-[10px] w-[14px] h-[27px] rounded-[2px] border border-[#567065]/30"
            style={{
              background:
                'radial-gradient(circle at 50% 22%, #474743 0 1.4px, #F4F2EE 1.8px 2.5px, transparent 3px), radial-gradient(circle at 50% 78%, #474743 0 1.4px, #F4F2EE 1.8px 2.5px, transparent 3px), linear-gradient(90deg, #9C9A93, #E6E3DC 45%, #8D8B84)',
              boxShadow: '0 4px 6px -2px rgba(10,27,22,0.32)',
            }}
          />
        </div>

        {/* Hanging Garments */}
        {ALL_PRODUCTS.map((product, idx) => {
          const pos = layout.items[idx] ?? { centerX: 0, zIndex: 1, isFront: false };
          const isFront = pos.isFront;
          const isSelected = idx === selectedIndex;

          return (
            <button
              key={product.id}
              type="button"
              role="listitem"
              aria-label={`${product.name}, ${product.colourName}. Select garment`}
              aria-pressed={isSelected}
              onMouseEnter={() => {
                setHoveredIndex(idx);
                setSelectedIndex(idx);
                setViewSide('front');
                impulseGarment(idx, 12);
              }}
              onFocus={() => {
                setSelectedIndex(idx);
                setViewSide('front');
              }}
              onClick={() => handleSelectGarment(idx)}
              style={{
                width: `${frontWidth}px`,
                height: `${garmentHeight}px`,
                top: '48px',
                transform: `translate3d(${(pos.centerX - frontWidth / 2).toFixed(1)}px, ${
                  isFront ? '6px' : '0px'
                }, 0) scale(${isFront ? 1.07 : 0.94})`,
                zIndex: pos.zIndex,
                transition:
                  'transform 520ms cubic-bezier(0.65, 0, 0.35, 1)',
              }}
              className="absolute left-0 origin-top focus-visible:outline-2 focus-visible:outline-[#173D32] cursor-pointer"
            >
              {/* Pendulum Swinging Container */}
              <div
                ref={(el) => {
                  swingRefs.current[idx] = el;
                }}
                style={{ transformOrigin: '50% 2%', perspective: '1100px' }}
                className="relative w-full h-full will-change-transform"
              >
                {/* Side-Profile Resting Face */}
                <div
                  style={{
                    width: `${sideWidth}px`,
                    marginLeft: `${-sideWidth / 2}px`,
                    backfaceVisibility: 'hidden',
                    transform: isFront ? 'rotateY(90deg)' : 'rotateY(0deg)',
                    opacity: isFront ? 0 : 1,
                    transition: isFront
                      ? 'transform 240ms cubic-bezier(0.4, 0, 1, 1), opacity 180ms linear 40ms'
                      : 'transform 320ms cubic-bezier(0.3, 0, 0.6, 1) 200ms, opacity 200ms linear 220ms',
                  }}
                  className="absolute top-0 left-1/2 h-full"
                >
                  {/* Soft wall shadow */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.16] blur-[7px] translate-x-[7%] translate-y-[4%] brightness-0 pointer-events-none"
                  >
                    <HangingGarmentSvg product={product} face="side" />
                  </div>
                  <HangingGarmentSvg product={product} face="side" />
                </div>

                {/* Front / Back Active Face */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    transformStyle: 'preserve-3d',
                    transform: isFront
                      ? `rotateY(${viewSide === 'back' && isSelected ? 180 : 0}deg)`
                      : 'rotateY(-90deg)',
                    opacity: isFront ? 1 : 0,
                    transition: isFront
                      ? 'transform 360ms cubic-bezier(0.22, 0.8, 0.3, 1) 140ms, opacity 180ms linear 140ms'
                      : 'transform 240ms cubic-bezier(0.4, 0, 1, 1), opacity 160ms linear',
                  }}
                  className="absolute inset-0"
                >
                  {/* Soft wall shadow */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.18] blur-[10px] translate-x-[5%] translate-y-[5%] brightness-0 pointer-events-none"
                  >
                    <HangingGarmentSvg
                      product={product}
                      face={isSelected && viewSide === 'back' ? 'back' : 'front'}
                    />
                  </div>
                  <div
                    style={{
                      transform: isSelected && viewSide === 'back' ? 'rotateY(180deg)' : 'none',
                    }}
                    className="w-full h-full"
                  >
                    <HangingGarmentSvg
                      product={product}
                      face={isSelected && viewSide === 'back' ? 'back' : 'front'}
                    />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Showroom Inspection Bar */}
      <div className="px-6 sm:px-9 pb-6 sm:pb-7 pt-4 border-t border-[#D7D4CB]/90 bg-[#F4F2EE]/70 backdrop-blur-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Active Garment Name & Colourway */}
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#567065] tabular-nums">
              <span>
                0{activeIndex + 1} / 0{ALL_PRODUCTS.length}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{activeProduct.colourName}</span>
            </div>

            <div className="mt-1 flex items-center gap-2.5">
              <span
                className="w-3.5 h-3.5 shrink-0 border border-[#173D32]/25"
                style={{ backgroundColor: activeProduct.colourHex }}
                aria-hidden="true"
              />
              <h3 className="font-display text-2xl sm:text-3xl tracking-[0.07em] text-[#173D32] whitespace-nowrap">
                {activeProduct.name}
              </h3>
            </div>
          </div>

          {/* Front/Back Switcher + Explore Product CTA */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Garment view"
              className="inline-flex border border-[#173D32] p-0.5 bg-[#EAE6DD]"
            >
              <button
                type="button"
                aria-pressed={viewSide === 'front'}
                onClick={() => handleSideToggle('front')}
                className={`px-3 py-1.5 text-[11px] tracking-[0.16em] uppercase transition-colors ${
                  viewSide === 'front'
                    ? 'bg-[#173D32] text-[#EAE6DD]'
                    : 'text-[#173D32] hover:bg-[#D7D4CB]/60'
                }`}
              >
                Front
              </button>
              <button
                type="button"
                aria-pressed={viewSide === 'back'}
                onClick={() => handleSideToggle('back')}
                className={`px-3 py-1.5 text-[11px] tracking-[0.16em] uppercase transition-colors ${
                  viewSide === 'back'
                    ? 'bg-[#173D32] text-[#EAE6DD]'
                    : 'text-[#173D32] hover:bg-[#D7D4CB]/60'
                }`}
              >
                Back
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ page: 'product', slug: activeProduct.slug })}
              className="px-5 py-2.5 bg-[#173D32] text-[#EAE6DD] text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#0F2820] transition-colors whitespace-nowrap"
            >
              EXPLORE PRODUCT
            </button>
          </div>
        </div>

        {/* Minimal Horizontal Rail Selector Dots / Quick Jumps */}
        <div className="mt-4 flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {ALL_PRODUCTS.map((item, idx) => {
            const isSel = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectGarment(idx)}
                aria-label={`Jump to ${item.name}`}
                className={`px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase border transition-colors whitespace-nowrap shrink-0 ${
                  isSel
                    ? 'border-[#173D32] bg-[#173D32] text-[#EAE6DD]'
                    : 'border-[#D7D4CB] bg-[#EAE6DD]/80 text-[#567065] hover:border-[#173D32] hover:text-[#173D32]'
                }`}
              >
                {item.name.replace('THE ', '')}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
