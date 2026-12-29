import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CAMPAIGN_ASSETS } from '../data/products';
import { DETAIL_HIGHLIGHTS, SPHERE_SCENES } from '../data/collections';
import { AppRoute } from './MegaMenu';

gsap.registerPlugin(ScrollTrigger);

interface EditorialSectionProps {
  onNavigate: (route: AppRoute) => void;
}

const EDITORIAL_PHOTO_2 = '/assets/aistudio/4R9A6995_e91b3215.JPG';

export function EditorialCampaign() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (mediaRef.current) {
        gsap.fromTo(
          mediaRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }

      if (copyRef.current) {
        gsap.fromTo(
          copyRef.current.children,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 76%',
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
      aria-label="BAZA VERO Editorial Story"
      className="w-full bg-[#A5634B] text-[#FEFEFE] py-20 md:py-28 border-b border-[#0A1B16]/15"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Original Editorial Photograph (4R9A6995) preserved untouched */}
          <div ref={mediaRef} className="lg:col-span-7">
            <div className="group relative w-full max-w-[680px] mx-auto lg:mx-0 aspect-[3/4] rounded-[18px] overflow-hidden bg-[#F4F2EE] border border-[#FEFEFE]/25">
              <img
                src={EDITORIAL_PHOTO_2}
                alt="BAZA VERO model wearing a brown button-up shirt, beige pleated trousers, patterned scarf, dark sunglasses, black belt, black leather boots, and carrying a black leather bag"
                width={3000}
                height={4000}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
              />
            </div>
          </div>

          {/* Minimal Warm Earthy Editorial Copy */}
          <div ref={copyRef} className="lg:col-span-5 flex flex-col items-start">
            <p className="text-xs tracking-[0.28em] uppercase text-[#FEFEFE]/90 font-medium mb-4">
              05 · EDITORIAL
            </p>
            <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl tracking-[0.05em] leading-[0.94] text-[#FEFEFE]">
              THE ART
              <br />
              OF DETAIL.
            </h2>
            <div className="w-14 h-px bg-[#FEFEFE]/60 my-7" aria-hidden="true" />
            <p className="text-base sm:text-lg text-[#FEFEFE]/95 leading-relaxed max-w-md">
              Every element matters. Every detail has a purpose.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SpheresSection() {
  return (
    <section className="w-full bg-[#EAE6DD] text-[#173D32] py-20 md:py-28 border-b border-[#D7D4CB]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <p className="text-xs tracking-[0.26em] uppercase text-[#A5634B] mb-3">
              06 · VERSATILITY
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-[0.05em] leading-[0.96]">
              ONE PAIR, DIFFERENT SPHERES
            </h2>
          </div>
          <p className="text-sm text-[#567065] max-w-md leading-relaxed">
            Built to hold the same composure across workspaces, city streets, and late evening spaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {SPHERE_SCENES.map((scene) => (
            <article key={scene.index} className="flex flex-col rounded-[18px] overflow-hidden bg-[#F4F2EE] border border-[#D7D4CB]">
              <div className="aspect-[4/3] overflow-hidden bg-[#D7D4CB]">
                <img
                  src={scene.image}
                  alt={scene.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs tracking-[0.22em] uppercase text-[#A5634B] tabular-nums">
                    {scene.index} — {scene.title}
                  </p>
                  <h3 className="mt-2 font-display text-2xl tracking-[0.08em] text-[#173D32]">
                    {scene.environment}
                  </h3>
                  <p className="mt-3 text-sm text-[#252729] leading-relaxed">
                    {scene.caption}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const DIAGRAM_OUTFIT_PHOTO = '/assets/aistudio/4R9A7030_96781c32.JPG';

interface DiagramPointConfig {
  id: string;
  side: 'left' | 'right';
  /** Exact normalized coordinate (%) inside the 3000x4000 4R9A7030 photograph */
  anchorX: number;
  anchorY: number;
  /** Fraction (0..1) across empty studio gap for monotonic non-crossing elbow routing */
  laneRatio: number;
  /** True when the anchor sits over dark fabric and benefits from a subtle Bone backing stroke */
  overDarkFabric?: boolean;
}

// Ordered top-to-bottom per side to match garment anatomy and prevent connector crossings
const LEFT_DIAGRAM_ORDER: DiagramPointConfig[] = [
  { id: 'collar', side: 'left', anchorX: 43.2, anchorY: 17.5, laneRatio: 0.18, overDarkFabric: true },
  { id: 'silhouette', side: 'left', anchorX: 38.6, anchorY: 27.8, laneRatio: 0.38, overDarkFabric: true },
  { id: 'buttons', side: 'left', anchorX: 49.7, anchorY: 34.4, laneRatio: 0.64, overDarkFabric: true },
  { id: 'cuffs', side: 'left', anchorX: 31.8, anchorY: 40.8, laneRatio: 0.88, overDarkFabric: false },
];

const RIGHT_DIAGRAM_ORDER: DiagramPointConfig[] = [
  { id: 'waistline', side: 'right', anchorX: 60.4, anchorY: 41.2, laneRatio: 0.28, overDarkFabric: true },
  { id: 'pleats', side: 'right', anchorX: 56.4, anchorY: 46.8, laneRatio: 0.62, overDarkFabric: false },
  { id: 'proportions', side: 'right', anchorX: 59.5, anchorY: 70.0, laneRatio: 0.84, overDarkFabric: false },
];

const ALL_DIAGRAM_POINTS: DiagramPointConfig[] = [
  ...LEFT_DIAGRAM_ORDER,
  ...RIGHT_DIAGRAM_ORDER,
];

interface ConnectorGeometry {
  id: string;
  side: 'left' | 'right';
  path: string;
  anchorX: number;
  anchorY: number;
  chevronPath: string;
  overDarkFabric: boolean;
}

interface ElevationBracket {
  x: number;
  topY: number;
  bottomY: number;
}

export function ProductDetailHighlights() {
  const [selectedId, setSelectedId] = useState<string>(DETAIL_HIGHLIGHTS[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const activeId = hoveredId ?? selectedId;

  const stageRef = useRef<HTMLDivElement>(null);
  const imgBoxRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [svgSize, setSvgSize] = useState<{ width: number; height: number }>({ width: 0, height: 0 });
  const [connectors, setConnectors] = useState<ConnectorGeometry[]>([]);
  const [elevationBracket, setElevationBracket] = useState<ElevationBracket | null>(null);

  const highlightById = new Map(DETAIL_HIGHLIGHTS.map((item) => [item.id, item]));
  const leftItems = LEFT_DIAGRAM_ORDER.map((cfg) => ({
    cfg,
    item: highlightById.get(cfg.id)!,
  })).filter((entry) => Boolean(entry.item));
  const rightItems = RIGHT_DIAGRAM_ORDER.map((cfg) => ({
    cfg,
    item: highlightById.get(cfg.id)!,
  })).filter((entry) => Boolean(entry.item));

  useEffect(() => {
    const stageEl = stageRef.current;
    const imgBoxEl = imgBoxRef.current;
    if (!stageEl || !imgBoxEl) return;

    let rafId = 0;

    const recompute = () => {
      const stageRect = stageEl.getBoundingClientRect();
      const imgRect = imgBoxEl.getBoundingClientRect();
      if (stageRect.width < 100 || imgRect.width < 80) return;

      const nextConnectors: ConnectorGeometry[] = [];
      // Approximate visible outer garment edges inside the 3000x4000 frame
      const garmentLeftEdge = imgRect.left - stageRect.left + imgRect.width * 0.30;
      const garmentRightEdge = imgRect.left - stageRect.left + imgRect.width * 0.67;

      for (const cfg of ALL_DIAGRAM_POINTS) {
        const cardEl = cardRefs.current[cfg.id];
        if (!cardEl) continue;

        const cardRect = cardEl.getBoundingClientRect();
        const targetX = imgRect.left - stageRect.left + (cfg.anchorX / 100) * imgRect.width;
        const targetY = imgRect.top - stageRect.top + (cfg.anchorY / 100) * imgRect.height;

        if (cfg.side === 'left') {
          const startX = cardRect.right - stageRect.left;
          const startY = cardRect.top - stageRect.top + cardRect.height * 0.5;
          const availableGap = Math.max(24, garmentLeftEdge - startX);
          const rawElbowX = startX + availableGap * cfg.laneRatio;
          const elbowX = Math.min(targetX - 18, Math.max(startX + 12, rawElbowX));
          const isNearlyFlat = Math.abs(startY - targetY) < 6;

          const path = isNearlyFlat
            ? `M ${startX.toFixed(1)} ${targetY.toFixed(1)} L ${(targetX - 5).toFixed(1)} ${targetY.toFixed(1)}`
            : `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${elbowX.toFixed(1)} ${startY.toFixed(1)} L ${elbowX.toFixed(1)} ${targetY.toFixed(1)} L ${(targetX - 5).toFixed(1)} ${targetY.toFixed(1)}`;

          // Subtle fine open chevron pointing rightward into the anchor dot
          const tipX = targetX - 5.5;
          const chevronPath = `M ${(tipX - 4.5).toFixed(1)} ${(targetY - 3).toFixed(1)} L ${tipX.toFixed(1)} ${targetY.toFixed(1)} L ${(tipX - 4.5).toFixed(1)} ${(targetY + 3).toFixed(1)}`;

          nextConnectors.push({
            id: cfg.id,
            side: 'left',
            path,
            anchorX: targetX,
            anchorY: targetY,
            chevronPath,
            overDarkFabric: Boolean(cfg.overDarkFabric),
          });
        } else {
          const startX = cardRect.left - stageRect.left;
          const startY = cardRect.top - stageRect.top + cardRect.height * 0.5;
          const availableGap = Math.max(24, startX - garmentRightEdge);
          const rawElbowX = startX - availableGap * cfg.laneRatio;
          const elbowX = Math.max(targetX + 18, Math.min(startX - 12, rawElbowX));
          const isNearlyFlat = Math.abs(startY - targetY) < 6;

          const path = isNearlyFlat
            ? `M ${startX.toFixed(1)} ${targetY.toFixed(1)} L ${(targetX + 5).toFixed(1)} ${targetY.toFixed(1)}`
            : `M ${startX.toFixed(1)} ${startY.toFixed(1)} L ${elbowX.toFixed(1)} ${startY.toFixed(1)} L ${elbowX.toFixed(1)} ${targetY.toFixed(1)} L ${(targetX + 5).toFixed(1)} ${targetY.toFixed(1)}`;

          // Subtle fine open chevron pointing leftward into the anchor dot
          const tipX = targetX + 5.5;
          const chevronPath = `M ${(tipX + 4.5).toFixed(1)} ${(targetY - 3).toFixed(1)} L ${tipX.toFixed(1)} ${targetY.toFixed(1)} L ${(tipX + 4.5).toFixed(1)} ${(targetY + 3).toFixed(1)}`;

          nextConnectors.push({
            id: cfg.id,
            side: 'right',
            path,
            anchorX: targetX,
            anchorY: targetY,
            chevronPath,
            overDarkFabric: Boolean(cfg.overDarkFabric),
          });
        }
      }

      setSvgSize({ width: stageRect.width, height: stageRect.height });
      setConnectors(nextConnectors);
      setElevationBracket({
        x: imgRect.left - stageRect.left + imgRect.width * 0.72,
        topY: imgRect.top - stageRect.top + imgRect.height * 0.165,
        bottomY: imgRect.top - stageRect.top + imgRect.height * 0.905,
      });
    };

    const scheduleRecompute = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(recompute);
    };

    scheduleRecompute();

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(scheduleRecompute) : null;
    if (observer) {
      observer.observe(stageEl);
      observer.observe(imgBoxEl);
      for (const el of Object.values(cardRefs.current)) {
        if (el) observer.observe(el);
      }
    }

    window.addEventListener('resize', scheduleRecompute);
    if (document.fonts?.ready) {
      document.fonts.ready.then(scheduleRecompute).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('resize', scheduleRecompute);
    };
  }, []);

  const renderCalloutButton = (
    cfg: DiagramPointConfig,
    item: (typeof DETAIL_HIGHLIGHTS)[number],
    align: 'left' | 'right'
  ) => {
    const isActive = item.id === activeId;
    const isLeftSide = align === 'right'; // Left column aligns text rightward toward the garment

    return (
      <button
        key={item.id}
        ref={(el) => {
          cardRefs.current[item.id] = el;
        }}
        type="button"
        onClick={() => setSelectedId(item.id)}
        onMouseEnter={() => setHoveredId(item.id)}
        onMouseLeave={() => setHoveredId(null)}
        onFocus={() => setHoveredId(item.id)}
        onBlur={() => setHoveredId(null)}
        aria-pressed={selectedId === item.id}
        className={`group relative w-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] px-3.5 py-3 lg:px-4 lg:py-3.5 border-t cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5634B] ${
          isLeftSide ? 'text-right' : 'text-left'
        } ${
          isActive
            ? 'bg-[#173D32] text-[#EAE6DD] border-[#173D32]'
            : 'bg-transparent text-[#173D32]/75 border-[#173D32]/20 hover:bg-[#173D32]/5 hover:text-[#173D32]'
        }`}
      >
        <div
          className={`flex items-baseline gap-2 ${
            isLeftSide ? 'justify-end flex-row-reverse' : 'justify-start'
          }`}
        >
          <span
            className={`text-[10px] tracking-[0.22em] font-medium tabular-nums transition-colors duration-300 ${
              isActive ? 'text-[#A5634B]' : 'text-[#567065]'
            }`}
          >
            {item.index}
          </span>
          <span className="font-display text-lg lg:text-[21px] tracking-[0.07em] leading-none">
            {item.title}
          </span>
        </div>

        <p
          className={`mt-1.5 text-[11px] lg:text-[12.5px] leading-[1.5] transition-colors duration-300 ${
            isActive ? 'text-[#EAE6DD]/92' : 'text-[#252729]/68'
          }`}
        >
          {item.summary}
        </p>

        <p
          className={`mt-1 text-[10px] leading-[1.4] transition-colors duration-300 ${
            isActive ? 'text-[#809288]' : 'text-[#567065]/75'
          }`}
        >
          {item.specNote}
        </p>
      </button>
    );
  };

  return (
    <section
      id="product-detail-highlights"
      aria-label="Product Detail Highlights — Garment Architecture"
      className="relative w-full bg-[#EAE6DD] text-[#173D32] py-20 md:py-24 lg:py-28 border-b border-[#D7D4CB] overflow-x-clip"
    >
      {/* Subtle seamless studio wash behind the central outfit photograph */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(46% 62% at 50% 56%, #E9EAE3 0%, #EAE6DD 72%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Preserved Editorial Section Heading */}
        <div className="text-center mb-10 md:mb-14">
          <p className="text-xs tracking-[0.26em] uppercase text-[#A5634B] mb-3">
            07 · GARMENT ARCHITECTURE
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-[0.05em] leading-[0.96] text-[#173D32]">
            PRODUCT DETAIL HIGHLIGHTS
          </h2>
          <div className="w-12 h-px bg-[#A5634B]/55 mx-auto mt-5" aria-hidden="true" />
        </div>

        {/* DESKTOP & TABLET: Unified 3-Column Technical Annotation Diagram */}
        <div
          ref={stageRef}
          className="hidden md:grid relative grid-cols-[minmax(175px,1fr)_minmax(300px,380px)_minmax(175px,1fr)] lg:grid-cols-[minmax(220px,1fr)_minmax(440px,540px)_minmax(220px,1fr)] xl:grid-cols-[minmax(260px,1fr)_minmax(500px,600px)_minmax(260px,1fr)] items-stretch gap-6 lg:gap-12 xl:gap-16"
        >
          {/* Left Side — Four Callouts (02 Collar, 01 Silhouette, 04 Buttons, 03 Cuffs) */}
          <div className="relative z-20 flex flex-col justify-between py-6 lg:py-10 gap-5 lg:gap-6">
            {leftItems.map(({ cfg, item }) => renderCalloutButton(cfg, item, 'right'))}
          </div>

          {/* Center Hero — Full-Length Original Outfit Photograph (4R9A7030) */}
          <div className="relative z-10 flex items-center justify-center">
            <div
              ref={imgBoxRef}
              className="relative w-full aspect-[3/4] select-none"
            >
              <img
                src={DIAGRAM_OUTFIT_PHOTO}
                alt="BAZA VERO full-length outfit showing brown button-up shirt with spread collar and rolled cuffs, black belt, and beige high-rise pleated trousers with black leather boots"
                width={3000}
                height={4000}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain object-center pointer-events-none"
              />

              {/* Delicate Bone edge feathers melt the studio backdrop directly into the page */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#EAE6DD] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#EAE6DD] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#EAE6DD] to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-[#EAE6DD] to-transparent"
              />

              {/* Interactive Hit Targets at exact garment landmarks */}
              {ALL_DIAGRAM_POINTS.map((cfg) => {
                const item = highlightById.get(cfg.id);
                if (!item) return null;
                const isActive = cfg.id === activeId;
                return (
                  <button
                    key={cfg.id}
                    type="button"
                    onClick={() => setSelectedId(cfg.id)}
                    onMouseEnter={() => setHoveredId(cfg.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    aria-label={`${item.index} ${item.title}`}
                    style={{ left: `${cfg.anchorX}%`, top: `${cfg.anchorY}%` }}
                    className={`absolute z-30 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A5634B] transition-transform duration-300 ${
                      isActive ? 'scale-110' : 'hover:scale-110'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Right Side — Three Callouts (06 Waistline, 05 Pleats, 07 Overall Outfit Proportions) */}
          <div className="relative z-20 flex flex-col justify-center py-12 lg:py-20 gap-8 lg:gap-12">
            {rightItems.map(({ cfg, item }) => renderCalloutButton(cfg, item, 'left'))}
          </div>

          {/* Dynamic Technical SVG Connector Layer (tracks exact garment coordinates on resize) */}
          {svgSize.width > 0 && svgSize.height > 0 && (
            <svg
              aria-hidden="true"
              width={svgSize.width}
              height={svgSize.height}
              viewBox={`0 0 ${svgSize.width} ${svgSize.height}`}
              className="pointer-events-none absolute inset-0 z-10 overflow-visible"
            >
              {/* Full-outfit vertical elevation rule revealed subtly when 07 is highlighted */}
              {elevationBracket && (
                <g
                  className="transition-opacity duration-300"
                  opacity={activeId === 'proportions' ? 0.72 : 0}
                >
                  <line
                    x1={elevationBracket.x}
                    y1={elevationBracket.topY}
                    x2={elevationBracket.x}
                    y2={elevationBracket.bottomY}
                    stroke="#173D32"
                    strokeWidth="0.9"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1={elevationBracket.x - 5}
                    y1={elevationBracket.topY}
                    x2={elevationBracket.x + 5}
                    y2={elevationBracket.topY}
                    stroke="#173D32"
                    strokeWidth="0.9"
                  />
                  <line
                    x1={elevationBracket.x - 5}
                    y1={elevationBracket.bottomY}
                    x2={elevationBracket.x + 5}
                    y2={elevationBracket.bottomY}
                    stroke="#173D32"
                    strokeWidth="0.9"
                  />
                </g>
              )}

              {/* Subtle inactive connectors first, active connector last so it renders cleanly on top */}
              {[...connectors]
                .sort((a, b) => Number(a.id === activeId) - Number(b.id === activeId))
                .map((conn) => {
                  const isActive = conn.id === activeId;
                  return (
                    <g key={conn.id}>
                      {/* Fine Bone halo strictly for legibility where lines/dots cross dark fabric */}
                      {(isActive || conn.overDarkFabric) && (
                        <path
                          d={conn.path}
                          fill="none"
                          stroke="#EAE6DD"
                          strokeWidth={isActive ? 2.6 : 1.9}
                          strokeLinejoin="miter"
                          opacity={isActive ? 0.65 : 0.35}
                        />
                      )}

                      <path
                        d={conn.path}
                        fill="none"
                        stroke="#173D32"
                        strokeWidth={isActive ? 1.25 : 0.85}
                        strokeLinejoin="miter"
                        opacity={isActive ? 1 : 0.32}
                        className="transition-all duration-300"
                      />

                      {/* Fine open chevron endpoint */}
                      <path
                        d={conn.chevronPath}
                        fill="none"
                        stroke="#173D32"
                        strokeWidth={isActive ? 1.15 : 0.8}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={isActive ? 1 : 0.38}
                        className="transition-all duration-300"
                      />

                      {/* Subtle outer concentric ring on anchor */}
                      <circle
                        cx={conn.anchorX}
                        cy={conn.anchorY}
                        r={isActive ? 8.5 : 5.5}
                        fill="none"
                        stroke={isActive ? '#EAE6DD' : '#173D32'}
                        strokeWidth={isActive ? 1.6 : 0.75}
                        opacity={isActive ? 0.85 : 0.25}
                        className="transition-all duration-300"
                      />
                      {isActive && (
                        <circle
                          cx={conn.anchorX}
                          cy={conn.anchorY}
                          r={8.5}
                          fill="none"
                          stroke="#173D32"
                          strokeWidth={1}
                        />
                      )}

                      {/* Crisp small circular anchor dot */}
                      <circle
                        cx={conn.anchorX}
                        cy={conn.anchorY}
                        r={isActive ? 3.5 : 2.75}
                        fill="#173D32"
                        stroke="#EAE6DD"
                        strokeWidth={1.15}
                        className="transition-all duration-300"
                      />
                    </g>
                  );
                })}
            </svg>
          )}
        </div>

        {/* MOBILE: Vertically Stacked Outfit with Tappable Anchor Dots + Readable Callouts */}
        <div className="md:hidden space-y-8">
          <div className="relative mx-auto w-full max-w-[380px] aspect-[3/4]">
            <img
              src={DIAGRAM_OUTFIT_PHOTO}
              alt="BAZA VERO full-length outfit showing brown button-up shirt with spread collar and rolled cuffs, black belt, and beige high-rise pleated trousers with black leather boots"
              width={3000}
              height={4000}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain object-center select-none pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#EAE6DD] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#EAE6DD] to-transparent"
            />

            {ALL_DIAGRAM_POINTS.map((cfg) => {
              const item = highlightById.get(cfg.id);
              if (!item) return null;
              const isActive = item.id === selectedId;
              return (
                <button
                  key={cfg.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-label={`Highlight ${item.index} ${item.title}`}
                  style={{ left: `${cfg.anchorX}%`, top: `${cfg.anchorY}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-medium tabular-nums border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#173D32] text-[#EAE6DD] border-[#EAE6DD] scale-115 shadow-sm'
                      : 'bg-[#EAE6DD]/92 text-[#173D32] border-[#173D32]/80'
                  }`}
                >
                  {item.index}
                </button>
              );
            })}
          </div>

          <div className="divide-y divide-[#173D32]/15 border-t border-b border-[#173D32]/15">
            {[...leftItems, ...rightItems].map(({ item }) => {
              const isActive = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-pressed={isActive}
                  className={`w-full text-left px-4 py-4 transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#173D32] text-[#EAE6DD]'
                      : 'bg-transparent text-[#173D32]'
                  }`}
                >
                  <div className="flex items-baseline gap-2.5">
                    <span
                      className={`text-[11px] tracking-[0.2em] font-medium tabular-nums ${
                        isActive ? 'text-[#A5634B]' : 'text-[#567065]'
                      }`}
                    >
                      {item.index}
                    </span>
                    <span className="font-display text-xl tracking-[0.07em] leading-none">
                      {item.title}
                    </span>
                  </div>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isActive ? 'text-[#EAE6DD]/92' : 'text-[#252729]/80'
                    }`}
                  >
                    {item.summary}
                  </p>
                  <p
                    className={`mt-1 text-[11px] ${
                      isActive ? 'text-[#809288]' : 'text-[#567065]'
                    }`}
                  >
                    {item.specNote}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BrandStory({ onNavigate }: EditorialSectionProps) {
  return (
    <section className="w-full bg-[#0A1B16] text-[#EAE6DD] py-24 md:py-32">
      <div className="max-w-[960px] mx-auto px-6 sm:px-10 text-center">
        <div className="flex justify-center mb-8">
          <span className="relative inline-block overflow-hidden select-none h-24 sm:h-28 aspect-[1563/2625]">
            <img
              src="/assets/aistudio/Dark-Favicon-transparent_acb6921e.png"
              alt="BAZA VERO Eagle Emblem"
              width={4096}
              height={4096}
              draggable={false}
              loading="lazy"
              decoding="async"
              className="absolute max-w-none w-[262.06%] h-[156.04%] -left-[74.79%] -top-[28.80%] pointer-events-none"
            />
          </span>
        </div>
        <p className="text-xs tracking-[0.28em] uppercase text-[#CEB2A3] mb-4">
          08 · BRAND STORY
        </p>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl tracking-[0.06em] leading-[0.98] text-[#EAE6DD]">
          A DIFFERENT WAY TO SHOW UP.
        </h2>
        <p className="mt-8 text-base sm:text-lg text-[#D7D4CB] leading-relaxed max-w-2xl mx-auto">
          Baza Vero takes its name from the Pacific Baza bird, representing a calm, alert and capable presence.
        </p>
        <p className="mt-4 text-base sm:text-lg text-[#EAE6DD] leading-relaxed max-w-2xl mx-auto">
          The brand is built around readiness, not heritage.
        </p>
        <div className="mt-10">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'about' })}
            className="px-7 py-3.5 rounded-[18px] border border-[#EAE6DD]/60 text-[#EAE6DD] text-xs tracking-[0.22em] uppercase font-medium hover:bg-[#173D32] hover:border-[#EAE6DD] transition-colors"
          >
            DISCOVER BAZA VERO
          </button>
        </div>
      </div>
    </section>
  );
}
