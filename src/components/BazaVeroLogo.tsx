import React from 'react';

interface BazaVeroLogoProps {
  variant?: 'primary' | 'reverse' | 'mark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showEstd?: boolean;
  wordmarkOnly?: boolean;
  className?: string;
}

/**
 * Official Baza Vero Brand Mark:
 * - Perched Pacific Baza bird silhouette (clean geometric crest & poised stance)
 * - BAZA VERO wordmark in refined editorial serif (Cormorant Garamond / Le Jour Serif cadence)
 * - ESTD 2026 in Cinzel
 * Never stretched, recoloured outside palette, or placed over busy areas.
 */
export function PacificBazaMark({
  color = '#173D32',
  className = 'w-6 h-7',
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Perched Pacific Baza bird silhouette with characteristic subtle crest */}
      <path
        d="M27.4 6.2c-1.8 0-3.5.7-4.8 1.9l-2.9-2.2c-.5-.3-1.1.1-.9.7l1.1 3.7c-2.2 2.4-3.4 5.9-3.4 9.7 0 4.1 1.6 7.9 4 10.7l-5.7 13.6c-.2.6.2 1.2.8 1.2h4.6c.4 0 .7-.2.9-.6l3.9-9.7c1 .2 2.1.4 3.2.4 5.6 0 10.1-4.5 10.1-10.2 0-2.7-1-5.1-2.6-7l3.3-2.5c.4-.3.3-1-.2-1.2l-4.4-1.3c-1.3-4.1-3.9-7.2-6.9-7.2zm4.8 12.1c-.7 0-1.3-.6-1.3-1.3s.6-1.3 1.3-1.3 1.3.6 1.3 1.3-.6 1.3-1.3 1.3z"
        fill={color}
      />
      {/* Horizontal architectural perch bar */}
      <rect x="11" y="47.5" width="26" height="1.75" fill={color} />
    </svg>
  );
}

export function BazaVeroLogo({
  variant = 'primary',
  size = 'md',
  wordmarkOnly = false,
  className = '',
}: BazaVeroLogoProps) {
  const color = variant === 'reverse' ? '#EAE6DD' : '#173D32';

  if (variant === 'mark') {
    const markSize = size === 'lg' ? 'w-11 h-12' : size === 'sm' ? 'w-5 h-6' : 'w-7 h-8';
    return <PacificBazaMark color={color} className={`${markSize} ${className}`} />;
  }

  // Wordmark-only crop strictly around BAZA VERO (x: 729..1808, y: 881..1044 inside 2048x2048 PNG)
  // Excludes both eagle emblem (x <= 609) and ESTD 2026 (y >= 1107) with 8px transparent margin.
  if (wordmarkOnly) {
    const wordmarkSizeClasses =
      size === 'lg'
        ? 'h-[36px] aspect-[1080/164]'
        : size === 'sm'
        ? 'h-[24px] aspect-[1080/164]'
        : 'h-[28px] lg:h-[32px] aspect-[1080/164]';

    return (
      <span
        className={`relative inline-block overflow-hidden select-none whitespace-nowrap shrink-0 align-middle ${wordmarkSizeClasses} ${className}`}
      >
        <img
          src="/assets/aistudio/Light-2-transparent_601f7db1.png"
          alt="BAZA VERO"
          draggable={false}
          className={`absolute max-w-none w-[189.63%] h-[1248.78%] -left-[67.50%] -top-[537.20%] pointer-events-none ${
            variant === 'reverse' ? 'brightness-0 invert opacity-90' : ''
          }`}
        />
      </span>
    );
  }

  // Exact aspect ratio (1560 x 617) framed around the opaque artwork inside the 2048x2048 PNG
  const sizeClasses =
    size === 'xl'
      ? 'h-[76px] w-[192px] sm:h-[92px] sm:w-[233px]'
      : size === 'lg'
      ? 'h-16 w-[162px]'
      : size === 'sm'
      ? 'h-10 w-[101px]'
      : 'h-[50px] w-[126px]';

  return (
    <span
      className={`relative inline-block overflow-hidden select-none whitespace-nowrap shrink-0 align-middle ${sizeClasses} ${className}`}
    >
      <img
        src="/assets/aistudio/Light-2-transparent_601f7db1.png"
        alt="BAZA VERO — ESTD 2026"
        draggable={false}
        className={`absolute max-w-none w-[131.28%] h-[331.93%] -left-[15.90%] -top-[113.13%] pointer-events-none ${
          variant === 'reverse' ? 'brightness-0 invert opacity-90' : ''
        }`}
      />
    </span>
  );
}
