import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ALL_PRODUCTS, Product } from '../data/products';
import {
  GarmentViewSide,
  WardrobeSelectionState,
  computeRailPositions,
  resolveActiveProduct,
  selectProductById,
  shouldTriggerHoverSelect,
  stepPendulum,
  stepSelectedProduct,
  toggleSelectedViewSide,
} from '../utils/wardrobe';
import {
  ImageLoadEntry,
  areUrlsSettled,
  buildWardrobePreloadPlan,
  collectAllWardrobeUrls,
  getImageSnapshotMap,
  prioritizeWardrobeSelection,
  startWardrobePreload,
  subscribeImageCache,
} from '../utils/imagePreloader';
import { HangingGarmentSvg } from './HangingGarmentSvg';
import { AppRoute } from './MegaMenu';

const ALL_WARDROBE_URLS = collectAllWardrobeUrls(ALL_PRODUCTS);
const INITIAL_CRITICAL_URLS = buildWardrobePreloadPlan(
  ALL_PRODUCTS,
  ALL_PRODUCTS[0].id,
  'front'
).criticalVisible;

interface WardrobeGarmentFaceProps {
  url?: string;
  entry?: ImageLoadEntry;
  alt: string;
  product: Product;
  face: 'front' | 'back' | 'side';
  isPriority: boolean;
  dropShadowClass: string;
}

function WardrobeGarmentFace({
  url,
  entry,
  alt,
  product,
  face,
  isPriority,
  dropShadowClass,
}: WardrobeGarmentFaceProps) {
  if (!url) {
    return <HangingGarmentSvg product={product} face={face} />;
  }

  if (entry?.status === 'ready') {
    return (
      <img
        src={url}
        alt={alt}
        width={entry.width > 0 ? entry.width : undefined}
        height={entry.height > 0 ? entry.height : undefined}
        decoding="sync"
        loading="eager"
        fetchPriority={isPriority ? 'high' : 'auto'}
        draggable={false}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-contain object-top ${dropShadowClass} pointer-events-none opacity-100 transition-opacity duration-300 ease-out`}
      />
    );
  }

  if (entry?.status === 'error') {
    return (
      <div
        role="img"
        aria-label={`${product.name} image unavailable`}
        className="w-full h-full flex flex-col items-center justify-center rounded-[12px] border border-[#173D32]/15 bg-[#F4F2EE]/65 px-2 text-center pointer-events-none"
      >
        <span
          className="w-4 h-4 rounded-full border border-[#173D32]/20 shrink-0"
          style={{ backgroundColor: product.colourHex }}
          aria-hidden="true"
        />
        {face !== 'side' && (
          <span className="mt-2 font-display text-xs tracking-[0.14em] text-[#173D32]/70 uppercase">
            {product.name}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="w-full h-full rounded-[12px] bg-[#D7D4CB]/30 pointer-events-none"
    />
  );
}

interface InteractiveWardrobeProps {
  onNavigate: (route: AppRoute) => void;
}

interface DragState {
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  accumDx: number;
  stepped: boolean;
  active: boolean;
  lockedAxis: 'x' | 'y' | null;
}

const DRAG_STEP_PX = 52;
const FLICK_STEP_PX = 24;
const WHEEL_STEP_PX = 44;
const WHEEL_COOLDOWN_MS = 150;
const SLIDE_HOVER_GUARD_MS = 540;
const HOVER_MOVE_THRESHOLD_PX = 12;

export function InteractiveWardrobe({ onNavigate }: InteractiveWardrobeProps) {
  const railAreaRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<DragState | null>(null);
  const didDragRef = useRef(false);
  const lastInputWasKeyboardRef = useRef(false);
  const lastMousePosRef = useRef<{ x: number; y: number } | null>(null);
  const slideAnchorPointerRef = useRef<{ x: number; y: number } | null>(null);
  const suppressHoverUntilRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const lastWheelStepAtRef = useRef(0);
  const swingRefs = useRef<Array<HTMLDivElement | null>>([]);
  const anglesRef = useRef<Array<{ angle: number; velocity: number }>>(
    ALL_PRODUCTS.map(() => ({ angle: 0, velocity: 0 }))
  );
  const rafRunningRef = useRef(false);
  const lastFrameRef = useRef(0);

  const [containerSize, setContainerSize] = useState({ width: 1280, height: 480 });
  const [selection, setSelection] = useState<WardrobeSelectionState>(() => ({
    activeProductId: ALL_PRODUCTS[0].id,
    viewSide: 'front',
  }));
  const [imageStates, setImageStates] = useState<Record<string, ImageLoadEntry>>(() =>
    getImageSnapshotMap(ALL_WARDROBE_URLS)
  );
  const entranceSwungRef = useRef(false);

  const initialReady = useMemo(
    () => areUrlsSettled(INITIAL_CRITICAL_URLS, imageStates),
    [imageStates]
  );

  const { product: activeProduct, index: activeIndex } = useMemo(
    () => resolveActiveProduct(ALL_PRODUCTS, selection.activeProductId),
    [selection.activeProductId]
  );
  const viewSide = selection.viewSide;

  const activeProductIdRef = useRef(activeProduct.id);
  activeProductIdRef.current = activeProduct.id;
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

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

  // Track whether focus shifts originate from keyboard vs pointer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'Tab' ||
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowRight' ||
        e.key === 'Enter' ||
        e.key === ' '
      ) {
        lastInputWasKeyboardRef.current = true;
      }
    };
    const onPointerDown = () => {
      lastInputWasKeyboardRef.current = false;
    };
    window.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('pointerdown', onPointerDown, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, []);

  const maxByHeight = Math.max(200, containerSize.height - 82);
  const maxByWidth =
    containerSize.width < 460
      ? 244
      : containerSize.width < 768
      ? 305
      : containerSize.width < 1100
      ? 365
      : 420;
  const garmentHeight = Math.min(maxByHeight, maxByWidth);
  const frontWidth = Math.round(garmentHeight * 0.72);
  const sideWidth = Math.round(garmentHeight * 0.30);
  const railTop = Math.max(
    16,
    Math.round((containerSize.height - garmentHeight * 1.09) * 0.30)
  );
  const railBarOffset = Math.max(6, Math.round(garmentHeight * 0.022));

  const layout = useMemo(
    () =>
      computeRailPositions({
        containerWidth: containerSize.width,
        garmentCount: ALL_PRODUCTS.length,
        frontWidth,
        sideWidth,
        activeIndex,
      }),
    [containerSize.width, frontWidth, sideWidth, activeIndex]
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

  // Subscribe to persistent decoded-image cache and kick off tiered preloading
  useEffect(() => {
    const sync = () => {
      setImageStates(getImageSnapshotMap(ALL_WARDROBE_URLS));
    };
    const unsubscribe = subscribeImageCache(sync);
    startWardrobePreload(ALL_PRODUCTS, activeProductIdRef.current, viewSide);
    sync();
    return unsubscribe;
    // Intentionally run once on mount; selection updates promote priorities separately.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Promote active garment's current face, opposite face, and neighbors immediately on change
  useEffect(() => {
    prioritizeWardrobeSelection(ALL_PRODUCTS, activeProduct.id, viewSide);
  }, [activeProduct.id, viewSide]);

  // Subtle entrance swing right when the decoded wardrobe garments are revealed
  useEffect(() => {
    if (!initialReady || entranceSwungRef.current || prefersReduced) return;
    entranceSwungRef.current = true;
    ALL_PRODUCTS.forEach((_, idx) => {
      anglesRef.current[idx].velocity = (idx % 2 === 0 ? 1 : -1) * (9 + idx * 1.2);
    });
    kickPendulum();
  }, [initialReady, kickPendulum, prefersReduced]);

  const markSlideTransition = useCallback((anchorX?: number, anchorY?: number) => {
    suppressHoverUntilRef.current = performance.now() + SLIDE_HOVER_GUARD_MS;
    if (anchorX !== undefined && anchorY !== undefined) {
      slideAnchorPointerRef.current = { x: anchorX, y: anchorY };
    } else if (lastMousePosRef.current) {
      slideAnchorPointerRef.current = { ...lastMousePosRef.current };
    } else {
      slideAnchorPointerRef.current = null;
    }
  }, []);

  const selectGarmentById = useCallback(
    (productId: string, pointerPos?: { x: number; y: number }) => {
      if (productId === activeProductIdRef.current) return;
      const prevIdx = activeIndexRef.current;
      const nextIdx = ALL_PRODUCTS.findIndex((p) => p.id === productId);
      if (nextIdx < 0) return;

      activeProductIdRef.current = productId;
      activeIndexRef.current = nextIdx;
      markSlideTransition(pointerPos?.x, pointerPos?.y);

      setSelection((prev) => selectProductById(ALL_PRODUCTS, prev, productId));
      const dir = nextIdx >= prevIdx ? 1 : -1;
      impulseGarment(nextIdx, dir * 16);
    },
    [impulseGarment, markSlideTransition]
  );

  const handleStep = useCallback(
    (delta: number, pointerPos?: { x: number; y: number }) => {
      const preview = stepSelectedProduct(
        ALL_PRODUCTS,
        { activeProductId: activeProductIdRef.current, viewSide: 'front' },
        delta
      );
      if (!preview.nextProduct) return;

      activeProductIdRef.current = preview.nextProduct.id;
      activeIndexRef.current = preview.nextIndex;
      markSlideTransition(pointerPos?.x, pointerPos?.y);

      setSelection(preview.state);
      impulseGarment(preview.nextIndex, delta * 18);
    },
    [impulseGarment, markSlideTransition]
  );

  const handleSideToggle = useCallback(
    (side: GarmentViewSide) => {
      if (side === viewSide) return;
      const idx = activeIndexRef.current;
      setSelection((prev) => toggleSelectedViewSide(prev, side));
      impulseGarment(idx, side === 'back' ? 12 : -12);
    },
    [impulseGarment, viewSide]
  );

  const handleGarmentPointerEnter = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>, productId: string) => {
      const pointerPos = { x: e.clientX, y: e.clientY };
      if (e.pointerType === 'mouse') {
        lastMousePosRef.current = pointerPos;
      }
      if (
        !shouldTriggerHoverSelect({
          pointerType: e.pointerType,
          isDragging: Boolean(dragRef.current?.active),
          nowMs: performance.now(),
          suppressUntilMs: suppressHoverUntilRef.current,
          pointerX: pointerPos.x,
          pointerY: pointerPos.y,
          anchor: slideAnchorPointerRef.current,
          moveThresholdPx: HOVER_MOVE_THRESHOLD_PX,
        })
      ) {
        return;
      }
      selectGarmentById(productId, pointerPos);
    },
    [selectGarmentById]
  );

  const handleGarmentClick = (product: Product) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    if (product.id === activeProduct.id) {
      onNavigate({ page: 'product', slug: product.slug });
    } else {
      selectGarmentById(product.id);
    }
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

  // Horizontal trackpad / wheel navigation on the rail
  useEffect(() => {
    const el = railAreaRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 2) {
        return;
      }
      e.preventDefault();
      const now = performance.now();
      wheelAccumRef.current += e.deltaX;

      if (
        Math.abs(wheelAccumRef.current) >= WHEEL_STEP_PX &&
        now - lastWheelStepAtRef.current >= WHEEL_COOLDOWN_MS
      ) {
        const dir = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        lastWheelStepAtRef.current = now;
        handleStep(dir, { x: e.clientX, y: e.clientY });
      }
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [handleStep]);

  // Unified pointer drag / touch swipe along the wardrobe rail
  useEffect(() => {
    const handleWindowPointerMove = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || e.pointerId !== drag.pointerId) return;

      const totalDx = e.clientX - drag.startX;
      const totalDy = e.clientY - drag.startY;
      const dx = e.clientX - drag.lastX;
      drag.lastX = e.clientX;

      if (!drag.lockedAxis) {
        if (Math.abs(totalDx) < 8 && Math.abs(totalDy) < 8) {
          return;
        }
        if (Math.abs(totalDy) > Math.abs(totalDx) * 1.15) {
          drag.lockedAxis = 'y';
          dragRef.current = null;
          return;
        }
        drag.lockedAxis = 'x';
        drag.active = true;
        didDragRef.current = true;
      }

      if (drag.lockedAxis === 'x') {
        if (Math.abs(dx) > 1) {
          impulseGarment(activeIndexRef.current, dx * 0.35);
        }
        drag.accumDx += dx;
        while (Math.abs(drag.accumDx) >= DRAG_STEP_PX) {
          const delta = drag.accumDx < 0 ? 1 : -1;
          drag.accumDx += drag.accumDx < 0 ? DRAG_STEP_PX : -DRAG_STEP_PX;
          drag.stepped = true;
          handleStep(delta, { x: e.clientX, y: e.clientY });
        }
      }
    };

    const handleWindowPointerEnd = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag || e.pointerId !== drag.pointerId) return;

      if (e.pointerType === 'mouse') {
        lastMousePosRef.current = { x: e.clientX, y: e.clientY };
      }

      if (
        e.type === 'pointerup' &&
        drag.lockedAxis === 'x' &&
        !drag.stepped &&
        Math.abs(e.clientX - drag.startX) >= FLICK_STEP_PX
      ) {
        handleStep(e.clientX - drag.startX < 0 ? 1 : -1, { x: e.clientX, y: e.clientY });
      } else if (drag.lockedAxis === 'x') {
        markSlideTransition(e.clientX, e.clientY);
      }

      dragRef.current = null;
      if (didDragRef.current) {
        window.setTimeout(() => {
          didDragRef.current = false;
        }, 0);
      }
    };

    window.addEventListener('pointermove', handleWindowPointerMove);
    window.addEventListener('pointerup', handleWindowPointerEnd);
    window.addEventListener('pointercancel', handleWindowPointerEnd);
    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerEnd);
      window.removeEventListener('pointercancel', handleWindowPointerEnd);
    };
  }, [handleStep, impulseGarment, markSlideTransition]);

  const handleRailPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    didDragRef.current = false;
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      accumDx: 0,
      stepped: false,
      active: false,
      lockedAxis: null,
    };
  };

  // Gentle pendulum brush when sweeping mouse across idle rail
  const handleRailPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      lastMousePosRef.current = { x: e.clientX, y: e.clientY };
    }
    if (dragRef.current?.active) return;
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

  return (
    <section
      aria-label="BAZA VERO Interactive Wardrobe Showroom"
      onKeyDown={handleKeyDown}
      className="relative isolate z-0 w-full pt-[96px] md:pt-[104px] min-h-screen lg:min-h-[min(100dvh,1040px)] flex flex-col justify-between overflow-x-clip select-none text-[#173D32] border-b border-[#D7D4CB]"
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

      {/* Horizontal Clothing Rail Stage (Drag, Swipe, Wheel, or Click) */}
      <div className="relative w-full max-w-[1440px] mx-auto flex-1 min-h-[300px] sm:min-h-[380px] flex flex-col">
        <div
          ref={railAreaRef}
          onPointerDown={handleRailPointerDown}
          onPointerMove={handleRailPointerMove}
          className="relative w-full flex-1 min-h-[300px] sm:min-h-[380px] flex items-center overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing"
          role="list"
          aria-label="Hanging Baza Vero garments"
        >
          {/* Wall-mounted Brushed Metallic Rail */}
          <div
            aria-hidden="true"
            style={{
              left: `${layout.railLeft}px`,
              width: `${layout.railWidth}px`,
              top: `${railTop + railBarOffset}px`,
            }}
            className="absolute h-[7px] rounded-full z-[2] pointer-events-none"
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

          {/* Subtle neutral rail shimmer while initial visible garments finish decoding */}
          {!initialReady && (
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none z-[1] flex items-start justify-center"
            >
              <div
                style={{
                  top: `${railTop + railBarOffset + 10}px`,
                  height: `${Math.round(garmentHeight * 0.88)}px`,
                  width: `${Math.max(frontWidth + sideWidth * 2, Math.round(layout.railWidth * 0.72))}px`,
                }}
                className="relative rounded-[18px] bg-gradient-to-b from-[#D7D4CB]/38 via-[#D7D4CB]/18 to-transparent"
              />
            </div>
          )}

          {/* Hanging Garments (revealed smoothly once initial visible set is fully decoded) */}
          <div
            data-wardrobe-ready={initialReady ? 'true' : 'false'}
            className={`absolute inset-0 z-[10] transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              initialReady ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            {ALL_PRODUCTS.map((product, idx) => {
              const pos = layout.items[idx] ?? { centerX: 0, zIndex: 10, isFront: false };
              const isFront = pos.isFront;
              const isSelected = product.id === activeProduct.id;
              const imgs = product.wardrobeImages;
              const sideEntry = imgs?.side ? imageStates[imgs.side] : undefined;
              const frontEntry = imgs?.front ? imageStates[imgs.front] : undefined;
              const backEntry = imgs?.back ? imageStates[imgs.back] : undefined;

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
                  onPointerEnter={(e) => handleGarmentPointerEnter(e, product.id)}
                  onFocus={() => {
                    if (lastInputWasKeyboardRef.current) {
                      selectGarmentById(product.id);
                    }
                  }}
                  onClick={() => handleGarmentClick(product)}
                  style={{
                    width: `${frontWidth}px`,
                    height: `${garmentHeight}px`,
                    top: `${railTop}px`,
                    transform: `translate3d(${(pos.centerX - frontWidth / 2).toFixed(1)}px, ${
                      isFront ? '6px' : '0px'
                    }, 0) scale(${isFront ? 1.09 : 0.91})`,
                    zIndex: pos.zIndex,
                    opacity: isFront ? 1 : 0.88,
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
                        width: `${Math.round(sideWidth * 1.18)}px`,
                        marginLeft: `${-Math.round(sideWidth * 1.18) / 2}px`,
                        backfaceVisibility: 'hidden',
                        transform: isFront ? 'rotateY(90deg)' : 'rotateY(0deg)',
                        opacity: isFront ? 0 : 1,
                        transition: isFront
                          ? 'transform 240ms cubic-bezier(0.4, 0, 1, 1), opacity 180ms linear 40ms'
                          : 'transform 320ms cubic-bezier(0.3, 0, 0.6, 1) 200ms, opacity 200ms linear 220ms',
                      }}
                      className="absolute top-0 left-1/2 h-full"
                    >
                      <WardrobeGarmentFace
                        url={imgs?.side}
                        entry={sideEntry}
                        alt={`${product.name} hanging side view`}
                        product={product}
                        face="side"
                        isPriority={!isFront}
                        dropShadowClass="drop-shadow-[5px_12px_10px_rgba(10,27,22,0.18)]"
                      />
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
                        <WardrobeGarmentFace
                          url={imgs?.front}
                          entry={frontEntry}
                          alt={`${product.name} front`}
                          product={product}
                          face="front"
                          isPriority={isFront && viewSide === 'front'}
                          dropShadowClass="drop-shadow-[8px_18px_14px_rgba(10,27,22,0.22)]"
                        />
                      </div>

                      {/* Back Face (180 deg) */}
                      <div
                        style={{
                          backfaceVisibility: 'hidden',
                          transform: 'rotateY(180deg)',
                        }}
                        className="absolute inset-0"
                      >
                        <WardrobeGarmentFace
                          url={imgs?.back}
                          entry={backEntry}
                          alt={`${product.name} back`}
                          product={product}
                          face="back"
                          isPriority={isFront && viewSide === 'back'}
                          dropShadowClass="drop-shadow-[8px_18px_14px_rgba(10,27,22,0.22)]"
                        />
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Selected Garment Bar: ONLY Product Name + FRONT / BACK */}
      <div className="px-6 sm:px-10 pb-7 sm:pb-9 pt-6 sm:pt-7 flex flex-col items-center justify-center gap-3 text-center">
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
          className="inline-flex items-center rounded-[18px] overflow-hidden border border-[#173D32]/35 bg-[#F4F2EE]/85 p-0.5"
        >
          <button
            type="button"
            aria-pressed={viewSide === 'front'}
            onClick={(e) => {
              e.stopPropagation();
              handleSideToggle('front');
            }}
            className={`px-4 py-1.5 rounded-l-[16px] text-[11px] tracking-[0.22em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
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
            className={`px-4 py-1.5 rounded-r-[16px] text-[11px] tracking-[0.22em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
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
