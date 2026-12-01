import React from 'react';
import { COMPANY } from '../data/utopiaData';

interface LogoProps {
  variant?: 'horizontal' | 'official';
  tone?: 'dark' | 'light';
  showDescriptor?: boolean;
  compactOnMobile?: boolean;
}

export const OFFICIAL_LOGO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/utopia-logo-official.png`;
export const OFFICIAL_MARK_SRC = `${import.meta.env.BASE_URL}assets/aistudio/utopia-logo-mark.png`;

export const Logo: React.FC<LogoProps> = ({
  variant = 'horizontal',
  tone = 'dark',
  showDescriptor = true,
  compactOnMobile = false,
}) => {
  if (variant === 'official') {
    return (
      <img
        src={OFFICIAL_LOGO_SRC}
        alt="Utopia — Thrive With Purpose"
        referrerPolicy="no-referrer"
        className="h-18 sm:h-20 w-auto object-contain"
      />
    );
  }

  const isLight = tone === 'light';

  return (
    <span className="inline-flex items-center gap-3 shrink-0">
      <span
        className={`inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl shrink-0 ${
          isLight ? 'bg-white p-1.5 shadow-sm' : ''
        }`}
      >
        <img
          src={OFFICIAL_MARK_SRC}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain"
        />
      </span>
      <span className="flex flex-col min-w-0">
        <span
          className={`font-display text-base sm:text-[1.1rem] font-extrabold tracking-tight leading-none whitespace-nowrap ${
            isLight ? 'text-white' : 'text-[#192F44]'
          }`}
        >
          {COMPANY.name}
        </span>
        {showDescriptor && (
          <span
            className={`${
              compactOnMobile ? 'hidden sm:block' : 'block'
            } mt-1 text-[0.6rem] font-semibold tracking-[0.14em] leading-none whitespace-nowrap ${
              isLight ? 'text-[#DEC06B]' : 'text-[#7D6221]'
            }`}
          >
            {COMPANY.descriptor}
          </span>
        )}
      </span>
    </span>
  );
};
