import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { COMPANY } from '../data/utopiaData';

export const AnnouncementBar: React.FC = () => {
  return (
    <div
      role="region"
      aria-label="Company quick details"
      className="bg-[#0E1D2D] text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[0.6875rem] sm:text-xs text-[#EBF1F6]/85">
        <div className="hidden md:flex items-center gap-2 shrink-0">
          <MapPin className="w-3.5 h-3.5 text-[#DEC06B]" aria-hidden="true" />
          <span>{COMPANY.location}</span>
        </div>

        <p className="font-medium tracking-[0.1em] uppercase text-center">
          PEOPLE FIRST. PURPOSE ALWAYS.{' '}
          <span className="font-bold text-[#DEC06B]">THRIVE WITH PURPOSE.</span>
        </p>

        <a
          href={COMPANY.telephoneHref}
          className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#DEC06B] transition-colors tabular-nums shrink-0"
        >
          <Phone className="w-3.5 h-3.5 text-[#DEC06B]" aria-hidden="true" />
          <span>{COMPANY.telephoneDisplay}</span>
        </a>
      </div>
    </div>
  );
};
