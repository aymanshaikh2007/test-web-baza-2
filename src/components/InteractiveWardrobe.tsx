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

  const [containerSize, setContainerSize] = useState({ width: 1280, height: 480 });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [viewSide, setViewSide] = useState<'front' | 'back'>('front');

  const activeProduct: Product = ALL_PRODUCTS[selectedIndex] ?? ALL_PRODUCTS[0];

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Measure wardrobe rail container width and height responsively
  useEffect(() => {
    const el = railAreaRef.current;
    if (!el) return;
    const updateSize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) {
        setContainerSize({ width: w, height: h });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const maxByHeight = Math.max(210, containerSize.height - 74);
  const maxByWidth =
    containerSize.width < 460
      ? 248
      : containerSize.width < 768
      ? 305
      : containerSize.width < 1100
      ? 360
      : 410;
  const garmentHeight = Math.min(maxByHeight, maxByWidth);
  const frontWidth = Math.round(garmentHeight * 0.72);
  const sideWidth = Math.round(garmentHeight * 0.31);
  const railTop = Math.max(28, Math.round((containerSize.height - garmentHeight) * 0.36));

  const layout = useMemo(
    () =>
      computeRailPositions({
        containerWidth: containerSize.width,
        garmentCount: ALL_PRODUCTS.length,
        frontWidth,
        sideWidth,
        activeIndex: selectedIndex,
      }),
    [containerSize.width, frontWidth, sideWidth, selectedIndex]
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
      anglesRef.current[idx].velocity = (idx % 2 === 0 ? 1 : -1) * (10 + idx * 1.4);
    });
    kickPendulum();
  }, [kickPendulum, prefersReduced]);

  const selectGarment = useCallback(
    (idx: number) => {
      if (idx === selectedIndex) return;
      const dir = idx > selectedIndex ? 1 : -1;
      setSelectedIndex(idx);
      setViewSide('front');
      impulseGarment(idx, dir * 16);
    },
    [impulseGarment, selectedIndex]
  );

  const handleGarmentClick = (idx: number, product: Product) => {
    if (idx === selectedIndex) {
      onNavigate({ page: 'product', slug: product.slug });
    } else {
      selectGarment(idx);
    }
  };

  const handleStep = useCallback(
    (delta: number) => {
      const nextIdx = stepGarmentIndex(selectedIndex, delta, ALL_PRODUCTS.length);
      setSelectedIndex(nextIdx);
      setViewSide('front');
      impulseGarment(nextIdx, delta * 18);
    },
    [impulseGarment, selectedIndex]
  );

  const handleSideToggle = (side: 'front' | 'back') => {
    if (side === viewSide) return;
    setViewSide(side);
    impulseGarment(selectedIndex, side === 'back' ? 12 : -12);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleStep(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleStep(1);
    }
  };

  // Pointer/swipe brushing across the rail
  const handleRailPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && Math.abs(e.movementX) > 0) {
      const rect = e.currentTarget.getBoundingClientRect();
      const pointerX = e.clientX - rect.left;
      layout.items.forEach((pos, idx) => {
        const dist = Math.abs(pointerX - pos.centerX);
        if (dist < frontWidth * 0.85) {
          impulseGarment(idx, e.movementX * 0.25 * (1 - dist / (frontWidth * 0.85)));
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
      impulseGarment(selectedIndex, dx * 0.45);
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
      aria-label="BAZA VERO Interactive Wardrobe Showroom"
      onKeyDown={handleKeyDown}
      className="relative w-full pt-[96px] md:pt-[104px] min-h-screen lg:h-screen lg:min-h-[680px] lg:max-h-[1040px] flex flex-col justify-between overflow-hidden select-none text-[#173D32] border-b border-[#D7D4CB]"
      style={{
        background:
          'radial-gradient(110% 88% at 50% 42%, #F4F2EE 0%, #EAE6DD 62%, #DDD8CD 100%)',
      }}
    >
      {/* Top Showroom Heading */}
      <div className="max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 pt-6 sm:pt-8 text-center">
        <p className="text-[11px] tracking-[0.28em] uppercase text-[#A5634B]">
          SHOWROOM RAIL · RELEASE 01
        </p>
        <h2 className="mt-1.5 font-display text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[0.07em] leading-none text-[#173D32]">
          YOUR WARDROBE. YOUR PRESENCE.
        </h2>
      </div>

      {/* Horizontal Clothing Rail Stage + Previous / Next Arrows */}
      <div className="relative w-full max-w-[1440px] mx-auto flex-1 min-h-[300px] sm:min-h-[380px] flex items-center">
        <button
          type="button"
          onClick={() => handleStep(-1)}
          aria-label="Previous garment"
          className="absolute left-3 sm:left-6 lg:left-10 top-1/2 -translate-y-1/2 z-50 w-11 h-11 border border-[#173D32]/30 bg-[#F4F2EE]/90 text-[#173D32] flex items-center justify-center hover:bg-[#173D32] hover:text-[#EAE6DD] hover:border-[#173D32] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div
          ref={railAreaRef}
          onPointerMove={handleRailPointerMove}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="relative w-full h-full flex items-center overflow-hidden touch-pan-y"
          role="list"
          aria-label="Hanging Baza Vero garments"
        >
          {/* Wall-mounted Brushed Metallic Rail */}
          <div
            aria-hidden="true"
            style={{
              left: `${layout.railLeft}px`,
              width: `${layout.railWidth}px`,
              top: `${railTop + 8}px`,
            }}
            className="absolute h-[7px] rounded-full z-0 pointer-events-none"
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background:
                  'linear-gradient(180deg, #FEFEFE 0%, #EAE6DD 20%, #9E9B94 48%, #5F5E59 68%, #A8A59E 88%, #77746E 100%)',
                boxShadow:
                  '0 2px 4px rgba(10,27,22,0.22), 0 22px 20px -10px rgba(10,27,22,0.24)',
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
            const hasRealImages = product.realProductImages.length > 0;

            return (
              <button
                key={product.id}
                type="button"
                role="listitem"
                aria-label={
                  isSelected
                    ? `Open ${product.name} product page`
                    : `Select ${product.name}`
                }
                aria-pressed={isSelected}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') {
                    selectGarment(idx);
                  }
                }}
                onFocus={() => selectGarment(idx)}
                onClick={() => handleGarmentClick(idx, product)}
                style={{
                  width: `${frontWidth}px`,
                  height: `${garmentHeight}px`,
                  top: `${railTop}px`,
                  transform: `translate3d(${(pos.centerX - frontWidth / 2).toFixed(1)}px, ${
                    isFront ? '10px' : '0px'
                  }, 0) scale(${isFront ? 1.1 : 0.91})`,
                  zIndex: pos.zIndex,
                  opacity: isFront ? 1 : 0.85,
                  transition:
                    'transform 520ms cubic-bezier(0.65, 0, 0.35, 1), opacity 320ms ease',
                }}
                className="absolute left-0 origin-top focus-visible:outline-2 focus-visible:outline-[#173D32] cursor-pointer"
              >
                {/* Pendulum Swinging Container */}
                <div
                  ref={(el) => {
                    swingRefs.current[idx] = el;
                  }}
                  style={{ transformOrigin: '50% 2%', perspective: '1200px' }}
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
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-[0.16] blur-[8px] translate-x-[7%] translate-y-[4%] brightness-0 pointer-events-none"
                    >
                      <HangingGarmentSvg product={product} face="side" />
                    </div>
                    <HangingGarmentSvg product={product} face="side" />
                  </div>

                  {/* Front / Back Active Face with true two-sided 3D flip */}
                  <div
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: isFront
                        ? `rotateY(${viewSide === 'back' && isSelected ? 180 : 0}deg)`
                        : 'rotateY(-90deg)',
                      opacity: isFront ? 1 : 0,
                      transition: isFront
                        ? 'transform 460ms cubic-bezier(0.22, 0.8, 0.3, 1) 80ms, opacity 200ms linear 100ms'
                        : 'transform 240ms cubic-bezier(0.4, 0, 1, 1), opacity 160ms linear',
                    }}
                    className="absolute inset-0"
                  >
                    {/* Front Face (0 deg) */}
                    <div
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(0deg)',
                      }}
                      className="absolute inset-0"
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-[0.22] blur-[12px] translate-x-[5%] translate-y-[6%] brightness-0 pointer-events-none"
                      >
                        <HangingGarmentSvg product={product} face="front" />
                      </div>
                      {hasRealImages ? (
                        <img
                          src={product.realProductImages[0]}
                          alt={`${product.name} front`}
                          referrerPolicy="no-referrer"
                          className="relative w-full h-full object-contain drop-shadow-[0_18px_24px_rgba(10,27,22,0.18)]"
                        />
                      ) : (
                        <HangingGarmentSvg product={product} face="front" />
                      )}
                    </div>

                    {/* Back Face (180 deg) */}
                    <div
                      style={{
                        backfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                      className="absolute inset-0"
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-[0.22] blur-[12px] translate-x-[5%] translate-y-[6%] brightness-0 pointer-events-none"
                      >
                        <HangingGarmentSvg product={product} face="back" />
                      </div>
                      {hasRealImages && product.realProductImages[1] ? (
                        <img
                          src={product.realProductImages[1]}
                          alt={`${product.name} back`}
                          referrerPolicy="no-referrer"
                          className="relative w-full h-full object-contain drop-shadow-[0_18px_24px_rgba(10,27,22,0.18)]"
                        />
                      ) : (
                        <HangingGarmentSvg product={product} face="back" />
                      )}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => handleStep(1)}
          aria-label="Next garment"
          className="absolute right-3 sm:right-6 lg:right-10 top-1/2 -translate-y-1/2 z-50 w-11 h-11 border border-[#173D32]/30 bg-[#F4F2EE]/90 text-[#173D32] flex items-center justify-center hover:bg-[#173D32] hover:text-[#EAE6DD] hover:border-[#173D32] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Bottom Selected Garment Bar: ONLY Product Name + FRONT / BACK */}
      <div className="px-6 sm:px-10 pb-7 sm:pb-9 pt-2 flex flex-col items-center justify-center gap-3 text-center">
        <button
          type="button"
          onClick={() => onNavigate({ page: 'product', slug: activeProduct.slug })}
          className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[0.1em] leading-none text-[#173D32] hover:text-[#A5634B] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173D32]"
        >
          {activeProduct.name}
        </button>

        <div
          role="group"
          aria-label="Garment view"
          className="inline-flex items-center border border-[#173D32]/35 bg-[#F4F2EE]/85 p-0.5"
        >
          <button
            type="button"
            aria-pressed={viewSide === 'front'}
            onClick={(e) => {
              e.stopPropagation();
              handleSideToggle('front');
            }}
            className={`px-4 py-1.5 text-[11px] tracking-[0.22em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              viewSide === 'front'
                ? 'bg-[#173D32] text-[#EAE6DD]'
                : 'text-[#173D32] hover:bg-[#D7D4CB]/60'
            }`}
          >
            FRONT
          </button>
          <button
            type="button"
            aria-pressed={viewSide === 'back'}
            onClick={(e) => {
              e.stopPropagation();
              handleSideToggle('back');
            }}
            className={`px-4 py-1.5 text-[11px] tracking-[0.22em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              viewSide === 'back'
                ? 'bg-[#173D32] text-[#EAE6DD]'
                : 'text-[#173D32] hover:bg-[#D7D4CB]/60'
            }`}
          >
            BACK
          </button>
        </div>
      </div>
    </section>
  );
}
