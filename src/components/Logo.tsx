import React from 'react';
import { COMPANY } from '../data/utopiaData';

interface LogoProps {
  variant?: 'horizontal' | 'official';
  showDescriptor?: boolean;
  compactOnMobile?: boolean;
  framed?: boolean;
}

export const OFFICIAL_LOGO_SRC = '/assets/aistudio/utopia-logo-official.png';
export const OFFICIAL_MARK_SRC = '/assets/aistudio/utopia-logo-mark.png';

/**
 * Renders the official Utopia logo asset.
 * - 'horizontal': emblem mark paired with crisp wordmark & descriptor for header.
 * - 'official': full stacked official lockup ("UTOPIA — Thrive With Purpose").
 */
export const Logo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  showDescriptor = true,
  compactOnMobile = false,
  framed = false,
}) => {
  if (variant === 'official') {
    const img = (
      <img
        src={OFFICIAL_LOGO_SRC}
        alt="Utopia — Thrive With Purpose"
        referrerPolicy="no-referrer"
        className="h-18 sm:h-20 w-auto object-contain"
      />
    );

    if (framed) {
      return (
        <span className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-3 shadow-sm border border-[#192F44]/10">
          {img}
        </span>
      );
    }

    return img;
  }

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <img
        src={OFFICIAL_MARK_SRC}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="h-9 sm:h-10 w-auto object-contain shrink-0"
      />
      <span className="flex flex-col min-w-0">
        <span className="font-display text-lg sm:text-[1.15rem] font-extrabold tracking-tight leading-none whitespace-nowrap text-[#192F44]">
          {COMPANY.name}
        </span>
        {showDescriptor && (
          <span
            className={`${
              compactOnMobile ? 'hidden sm:block' : 'block'
            } mt-1 text-[0.625rem] font-semibold tracking-[0.14em] leading-none whitespace-nowrap text-[#7D6221]`}
          >
            {COMPANY.descriptor}
          </span>
        )}
      </span>
    </span>
  );
};
