import React from 'react';
import { Product } from '../data/products';

interface GarmentPlateProps {
  product: Product;
  view?: 'front' | 'back' | 'collar' | 'cuff';
  className?: string;
}

/**
 * Architectural garment colourway plate used strictly as an editable studio placeholder
 * while actual product photography is pending. Never misrepresents AI human photos
 * as official garment fabric or fit photography.
 */
export function GarmentPlate({ product, view = 'front', className = '' }: GarmentPlateProps) {
  const fill = product.colourHex;
  const shade = product.colourSecondaryHex;
  const isDarkGarment = isHexDark(fill);
  const seamStroke = isDarkGarment ? 'rgba(234,230,221,0.34)' : 'rgba(23,61,50,0.28)';
  const buttonFill = isDarkGarment ? '#EAE6DD' : '#173D32';

  return (
    <div
      className={`relative w-full h-full flex flex-col items-center justify-between bg-[#F4F2EE] border border-[#D7D4CB]/70 p-6 overflow-hidden select-none ${className}`}
    >
      {/* Top subtle archival index */}
      <div className="w-full flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#567065]">
        <span>{product.category === 'shirt' ? 'SHIRT PLATE' : 'TROUSER PLATE'}</span>
        <span>{view.toUpperCase()}</span>
      </div>

      {/* Garment architectural vector elevation */}
      <div className="flex-1 w-full flex items-center justify-center py-4">
        {product.category === 'shirt' ? (
          <ShirtSvg view={view} fill={fill} shade={shade} seamStroke={seamStroke} buttonFill={buttonFill} />
        ) : (
          <TrouserSvg view={view} fill={fill} shade={shade} seamStroke={seamStroke} buttonFill={buttonFill} />
        )}
      </div>

      {/* Bottom tonal swatch & honest placeholder notice */}
      <div className="w-full flex items-center justify-between gap-3 pt-3 border-t border-[#D7D4CB]/70">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-3.5 h-3.5 shrink-0 border border-[#173D32]/25"
            style={{ backgroundColor: fill }}
            aria-hidden="true"
          />
          <span className="text-[11px] tracking-[0.12em] uppercase text-[#252729] truncate">
            {product.colourName}
          </span>
        </div>
        <span className="text-[10px] tracking-[0.12em] uppercase text-[#809288] whitespace-nowrap shrink-0">
          Studio Photo Pending
        </span>
      </div>
    </div>
  );
}

function ShirtSvg({
  view,
  fill,
  shade,
  seamStroke,
  buttonFill,
}: {
  view: 'front' | 'back' | 'collar' | 'cuff';
  fill: string;
  shade: string;
  seamStroke: string;
  buttonFill: string;
}) {
  if (view === 'collar') {
    return (
      <svg viewBox="0 0 240 240" className="w-[74%] max-w-[400px] h-auto" aria-hidden="true">
        <path d="M24 66 L84 36 L156 36 L216 66 L216 218 L24 218 Z" fill={fill} />
        <path d="M84 36 L120 68 L156 36 L142 22 L98 22 Z" fill={shade} stroke={seamStroke} strokeWidth="1.5" />
        <path d="M84 36 L68 78 L112 66 Z" fill={fill} stroke={seamStroke} strokeWidth="1.5" />
        <path d="M156 36 L172 78 L128 66 Z" fill={fill} stroke={seamStroke} strokeWidth="1.5" />
        <rect x="111" y="64" width="18" height="154" fill={shade} opacity="0.45" />
        <line x1="111" y1="64" x2="111" y2="218" stroke={seamStroke} strokeWidth="1.2" />
        <line x1="129" y1="64" x2="129" y2="218" stroke={seamStroke} strokeWidth="1.2" />
        {[82, 122, 162, 200].map((y) => (
          <circle key={y} cx="120" cy={y} r="3.5" fill={buttonFill} />
        ))}
      </svg>
    );
  }

  if (view === 'cuff') {
    return (
      <svg viewBox="0 0 240 240" className="w-[74%] max-w-[400px] h-auto" aria-hidden="true">
        <path d="M68 24 L172 24 L182 152 L58 152 Z" fill={fill} stroke={seamStroke} strokeWidth="1.2" />
        <path d="M58 152 L182 152 L186 206 L54 206 Z" fill={shade} stroke={seamStroke} strokeWidth="1.5" />
        <line x1="120" y1="90" x2="120" y2="152" stroke={seamStroke} strokeWidth="1.4" />
        <circle cx="120" cy="179" r="4" fill={buttonFill} />
        <circle cx="152" cy="179" r="3" fill={buttonFill} opacity="0.7" />
      </svg>
    );
  }

  if (view === 'back') {
    return (
      <svg viewBox="0 0 260 280" className="w-[78%] max-w-[420px] h-auto" aria-hidden="true">
        {/* Sleeves */}
        <path d="M62 50 L20 112 L42 128 L72 90 Z" fill={shade} stroke={seamStroke} strokeWidth="1.2" />
        <path d="M198 50 L240 112 L218 128 L188 90 Z" fill={shade} stroke={seamStroke} strokeWidth="1.2" />
        {/* Loose-fit body */}
        <path d="M62 50 L96 34 L164 34 L198 50 L194 244 Q130 256 66 244 Z" fill={fill} stroke={seamStroke} strokeWidth="1.2" />
        {/* Back yoke & center pleat */}
        <line x1="62" y1="74" x2="198" y2="74" stroke={seamStroke} strokeWidth="1.5" />
        <line x1="124" y1="74" x2="124" y2="180" stroke={seamStroke} strokeWidth="1" strokeDasharray="3 3" />
        <line x1="136" y1="74" x2="136" y2="180" stroke={seamStroke} strokeWidth="1" strokeDasharray="3 3" />
        {/* Collar stand */}
        <path d="M96 34 L164 34 L158 22 L102 22 Z" fill={shade} stroke={seamStroke} strokeWidth="1.2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 280" className="w-[78%] max-w-[420px] h-auto" aria-hidden="true">
      {/* Left and Right Sleeves */}
      <path d="M62 50 L16 146 L40 158 L72 92 Z" fill={shade} stroke={seamStroke} strokeWidth="1.2" />
      <path d="M198 50 L244 146 L220 158 L188 92 Z" fill={shade} stroke={seamStroke} strokeWidth="1.2" />
      {/* Cuffs */}
      <path d="M16 146 L40 158 L35 172 L11 160 Z" fill={fill} stroke={seamStroke} strokeWidth="1.2" />
      <path d="M244 146 L220 158 L225 172 L249 160 Z" fill={fill} stroke={seamStroke} strokeWidth="1.2" />
      {/* Loose-fit Body */}
      <path
        d="M62 50 L96 34 L130 48 L164 34 L198 50 L192 246 Q130 258 68 246 Z"
        fill={fill}
        stroke={seamStroke}
        strokeWidth="1.2"
      />
      {/* Spread Collar */}
      <path d="M96 34 L82 64 L126 52 Z" fill={shade} stroke={seamStroke} strokeWidth="1.2" />
      <path d="M164 34 L178 64 L134 52 Z" fill={shade} stroke={seamStroke} strokeWidth="1.2" />
      {/* Clean Placket */}
      <line x1="125" y1="52" x2="125" y2="250" stroke={seamStroke} strokeWidth="1" />
      <line x1="135" y1="52" x2="135" y2="250" stroke={seamStroke} strokeWidth="1" />
      {[68, 98, 128, 158, 188, 218].map((y) => (
        <circle key={y} cx="130" cy={y} r="2.2" fill={buttonFill} />
      ))}
    </svg>
  );
}

function TrouserSvg({
  view,
  fill,
  shade,
  seamStroke,
  buttonFill,
}: {
  view: 'front' | 'back' | 'collar' | 'cuff';
  fill: string;
  shade: string;
  seamStroke: string;
  buttonFill: string;
}) {
  if (view === 'back') {
    return (
      <svg viewBox="0 0 240 280" className="w-[74%] max-w-[400px] h-auto" aria-hidden="true">
        <path d="M68 22 L172 22 L182 256 L136 256 L120 124 L104 256 L58 256 Z" fill={fill} stroke={seamStroke} strokeWidth="1.2" />
        <rect x="68" y="22" width="104" height="16" fill={shade} stroke={seamStroke} strokeWidth="1.2" />
        <line x1="80" y1="62" x2="108" y2="62" stroke={seamStroke} strokeWidth="1.5" />
        <line x1="132" y1="62" x2="160" y2="62" stroke={seamStroke} strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 280" className="w-[74%] max-w-[400px] h-auto" aria-hidden="true">
      {/* High-rise tailored trouser silhouette */}
      <path d="M68 22 L172 22 L184 256 L136 256 L120 120 L104 256 L56 256 Z" fill={fill} stroke={seamStroke} strokeWidth="1.2" />
      {/* Extended high-rise waistband */}
      <rect x="68" y="22" width="104" height="18" fill={shade} stroke={seamStroke} strokeWidth="1.2" />
      <circle cx="122" cy="31" r="2.6" fill={buttonFill} />
      {/* Double front pleats */}
      <line x1="92" y1="40" x2="86" y2="112" stroke={seamStroke} strokeWidth="1.4" />
      <line x1="102" y1="40" x2="98" y2="102" stroke={seamStroke} strokeWidth="1.1" />
      <line x1="148" y1="40" x2="154" y2="112" stroke={seamStroke} strokeWidth="1.4" />
      <line x1="138" y1="40" x2="142" y2="102" stroke={seamStroke} strokeWidth="1.1" />
      {/* Center leg creases */}
      <line x1="86" y1="112" x2="80" y2="254" stroke={seamStroke} strokeWidth="1" strokeDasharray="4 3" />
      <line x1="154" y1="112" x2="160" y2="254" stroke={seamStroke} strokeWidth="1" strokeDasharray="4 3" />
    </svg>
  );
}

function isHexDark(hex: string): boolean {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
}
