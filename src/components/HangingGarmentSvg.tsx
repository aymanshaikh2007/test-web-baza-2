import React from 'react';
import { Product } from '../data/products';

interface HangingGarmentSvgProps {
  product: Product;
  face: 'side' | 'front' | 'back';
  className?: string;
}

function isHexDark(hex: string): boolean {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.5;
}

/**
 * Tailored hanging garment artwork with brushed steel hook curled over the rail,
 * dark walnut/forest architectural hanger bar, and accurate side/front/back elevations
 * for Baza Vero loose-fit formal shirts and high-rise pleated trousers.
 */
export function HangingGarmentSvg({ product, face, className = '' }: HangingGarmentSvgProps) {
  const fill = product.colourHex;
  const shade = product.colourSecondaryHex;
  const isDark = isHexDark(fill);
  const seam = isDark ? 'rgba(234,230,221,0.34)' : 'rgba(23,61,50,0.28)';
  const button = isDark ? '#EAE6DD' : '#173D32';
  const wood = '#3B2820';
  const woodHighlight = '#5B4034';
  const hookMetal = '#7A7D7B';

  if (face === 'side') {
    if (product.category === 'trouser') {
      return (
        <svg viewBox="0 0 110 340" className={`w-full h-full ${className}`} aria-hidden="true">
          {/* Hook curling over rail */}
          <path
            d="M55 4 C64 4 68 12 64 19 C60 25 55 28 55 34"
            fill="none"
            stroke={hookMetal}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Clamp bar hanger */}
          <rect x="34" y="34" width="42" height="10" rx="2" fill={wood} />
          <line x1="36" y1="37" x2="74" y2="37" stroke={woodHighlight} strokeWidth="1.2" />
          {/* Side-profile high-rise pleated trouser drape */}
          <path
            d="M36 44 L74 44 L78 145 L72 326 L38 326 L35 145 Z"
            fill={fill}
            stroke={seam}
            strokeWidth="1.1"
          />
          {/* Side crease & fold */}
          <path d="M55 44 L53 326" stroke={shade} strokeWidth="2.5" opacity="0.55" />
          <line x1="62" y1="48" x2="62" y2="322" stroke={seam} strokeWidth="1" strokeDasharray="4 4" />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 110 340" className={`w-full h-full ${className}`} aria-hidden="true">
        {/* Hook curling over rail */}
        <path
          d="M55 4 C64 4 68 12 64 19 C60 25 55 28 55 34"
          fill="none"
          stroke={hookMetal}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Side shoulder hanger profile */}
        <path d="M44 40 Q55 32 66 40 L72 52 L38 52 Z" fill={wood} />
        {/* Side-profile hanging formal shirt (collar, shoulder drape, sleeve fold, curved hem) */}
        <path
          d="M42 42 L68 42 L76 74 L74 268 Q56 278 36 266 L34 74 Z"
          fill={fill}
          stroke={seam}
          strokeWidth="1.1"
        />
        {/* Side collar profile */}
        <path d="M44 36 L66 36 L68 50 L42 50 Z" fill={shade} stroke={seam} strokeWidth="1" />
        {/* Vertical sleeve & drape shadow */}
        <path d="M46 66 L64 66 L66 254 L44 254 Z" fill={shade} opacity="0.45" />
        <line x1="55" y1="68" x2="55" y2="262" stroke={seam} strokeWidth="1" />
      </svg>
    );
  }

  if (product.category === 'trouser') {
    return (
      <svg viewBox="0 0 240 340" className={`w-full h-full ${className}`} aria-hidden="true">
        {/* Hanger hook */}
        <path
          d="M120 4 C131 4 137 14 131 23 C126 30 120 33 120 40"
          fill="none"
          stroke={hookMetal}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* Clamp hanger bar */}
        <rect x="64" y="40" width="112" height="11" rx="2" fill={wood} />
        <line x1="68" y1="43" x2="172" y2="43" stroke={woodHighlight} strokeWidth="1.2" />
        {/* Clamp clips */}
        <rect x="74" y="47" width="10" height="9" fill="#5A5D5B" />
        <rect x="156" y="47" width="10" height="9" fill="#5A5D5B" />
        {/* High-rise pleated trouser body */}
        <path
          d="M72 54 L168 54 L178 326 L134 326 L120 172 L106 326 L62 326 Z"
          fill={fill}
          stroke={seam}
          strokeWidth="1.2"
        />
        {/* Extended waistband */}
        <rect x="72" y="54" width="96" height="18" fill={shade} stroke={seam} strokeWidth="1.1" />
        {face === 'front' ? (
          <>
            <circle cx="122" cy="63" r="2.4" fill={button} />
            <line x1="94" y1="72" x2="88" y2="150" stroke={seam} strokeWidth="1.3" />
            <line x1="104" y1="72" x2="100" y2="138" stroke={seam} strokeWidth="1" />
            <line x1="146" y1="72" x2="152" y2="150" stroke={seam} strokeWidth="1.3" />
            <line x1="136" y1="72" x2="140" y2="138" stroke={seam} strokeWidth="1" />
            <line x1="88" y1="150" x2="82" y2="324" stroke={seam} strokeWidth="1" strokeDasharray="4 4" />
            <line x1="152" y1="150" x2="158" y2="324" stroke={seam} strokeWidth="1" strokeDasharray="4 4" />
          </>
        ) : (
          <>
            <line x1="82" y1="92" x2="108" y2="92" stroke={seam} strokeWidth="1.5" />
            <line x1="132" y1="92" x2="158" y2="92" stroke={seam} strokeWidth="1.5" />
            <line x1="120" y1="72" x2="120" y2="172" stroke={seam} strokeWidth="1.1" />
          </>
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 340" className={`w-full h-full ${className}`} aria-hidden="true">
      {/* Hanger hook curled onto rail */}
      <path
        d="M130 4 C141 4 147 14 141 23 C136 30 130 33 130 40"
        fill="none"
        stroke={hookMetal}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Sculpted architectural wood hanger */}
      <path
        d="M130 38 L52 68 Q46 71 50 76 L72 78 L130 56 L188 78 L210 76 Q214 71 208 68 Z"
        fill={wood}
      />
      <path d="M130 42 L62 68 L130 52 L198 68 Z" fill={woodHighlight} opacity="0.55" />

      {/* Sleeves */}
      <path d="M62 72 L22 184 L46 196 L74 114 Z" fill={shade} stroke={seam} strokeWidth="1.1" />
      <path d="M198 72 L238 184 L214 196 L186 114 Z" fill={shade} stroke={seam} strokeWidth="1.1" />
      {/* Cuffs */}
      <path d="M22 184 L46 196 L41 210 L17 198 Z" fill={fill} stroke={seam} strokeWidth="1.1" />
      <path d="M238 184 L214 196 L219 210 L243 198 Z" fill={fill} stroke={seam} strokeWidth="1.1" />

      {/* Loose-fit formal shirt body */}
      <path
        d="M62 72 L98 54 L130 66 L162 54 L198 72 L192 284 Q130 296 68 284 Z"
        fill={fill}
        stroke={seam}
        strokeWidth="1.2"
      />

      {face === 'front' ? (
        <>
          {/* Collar */}
          <path d="M98 54 L84 86 L126 72 Z" fill={shade} stroke={seam} strokeWidth="1.1" />
          <path d="M162 54 L176 86 L134 72 Z" fill={shade} stroke={seam} strokeWidth="1.1" />
          {/* Clean front placket */}
          <line x1="125" y1="72" x2="125" y2="288" stroke={seam} strokeWidth="1" />
          <line x1="135" y1="72" x2="135" y2="288" stroke={seam} strokeWidth="1" />
          {[90, 122, 154, 186, 218, 250].map((y) => (
            <circle key={y} cx="130" cy={y} r="2.2" fill={button} />
          ))}
        </>
      ) : (
        <>
          {/* Back collar stand & yoke */}
          <path d="M98 54 L162 54 L156 42 L104 42 Z" fill={shade} stroke={seam} strokeWidth="1.1" />
          <line x1="64" y1="96" x2="196" y2="96" stroke={seam} strokeWidth="1.4" />
          <line x1="124" y1="96" x2="124" y2="205" stroke={seam} strokeWidth="1" strokeDasharray="3 3" />
          <line x1="136" y1="96" x2="136" y2="205" stroke={seam} strokeWidth="1" strokeDasharray="3 3" />
        </>
      )}
    </svg>
  );
}
