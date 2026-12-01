import React from 'react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div
      role="region"
      aria-label="Brand statement"
      className="bg-[#132333] text-white border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-center text-center">
        <p className="text-[0.6875rem] sm:text-xs font-medium tracking-[0.12em] uppercase text-[#EBF1F6]/90 leading-snug">
          PEOPLE FIRST. PURPOSE ALWAYS.{' '}
          <span className="font-bold text-[#DEC06B]">THRIVE WITH PURPOSE.</span>
        </p>
      </div>
    </div>
  );
};
