import React from 'react';

interface BazaVeroLogoProps {
  variant?: 'primary' | 'reverse' | 'mark';
  size?: 'sm' | 'md' | 'lg';
  showEstd?: boolean;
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
  showEstd = true,
  className = '',
}: BazaVeroLogoProps) {
  const color = variant === 'reverse' ? '#EAE6DD' : '#173D32';
  const estdColor = variant === 'reverse' ? '#C5C1BA' : '#567065';

  if (variant === 'mark') {
    const markSize = size === 'lg' ? 'w-11 h-12' : size === 'sm' ? 'w-5 h-6' : 'w-7 h-8';
    return <PacificBazaMark color={color} className={`${markSize} ${className}`} />;
  }

  const wordmarkClasses =
    size === 'lg'
      ? 'text-2xl md:text-3xl tracking-[0.28em]'
      : size === 'sm'
      ? 'text-base tracking-[0.22em]'
      : 'text-lg md:text-xl tracking-[0.26em]';

  const markClasses =
    size === 'lg' ? 'w-7 h-8' : size === 'sm' ? 'w-4 h-5' : 'w-5 h-6';

  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <PacificBazaMark color={color} className={markClasses} />
      <span className="inline-flex flex-col leading-none">
        <span
          className={`font-wordmark font-semibold uppercase ${wordmarkClasses}`}
          style={{ color }}
        >
          BAZA VERO
        </span>
        {showEstd && (
          <span
            className="font-estd text-[9px] tracking-[0.34em] uppercase mt-1"
            style={{ color: estdColor }}
          >
            ESTD 2026
          </span>
        )}
      </span>
    </span>
  );
}
