import React, { useState } from 'react';
import { ArrowDown, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { COMPANY, IMAGES } from '../data/utopiaData';
import { OFFICIAL_MARK_SRC } from './Logo';

interface HeroProps {
  onNavigate: (id: string) => void;
}

const HERO_PILLARS = [
  {
    dots: 1,
    title: 'Recruitment & Selection',
    description:
      'Connecting the right people to the right opportunities through thoughtful talent search.',
  },
  {
    dots: 2,
    title: 'HR Consultancy',
    description:
      'Building stronger people practices, clearer processes and workplace cultures that perform.',
  },
  {
    dots: 3,
    title: 'Career Mentorship',
    description:
      'Helping individuals discover strengths and take confident steps towards meaningful goals.',
  },
  {
    dots: 4,
    title: 'Leadership & Wellbeing',
    description:
      'Supporting leaders and healthier, connected work environments where people flourish.',
  },
];

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative bg-[#FAF8F4] text-[#192F44] overflow-hidden pt-10 sm:pt-14 pb-16 sm:pb-20"
    >
      {/* Subtle Vertical Editorial Guide Lines matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block max-w-6xl mx-auto absolute inset-y-0 inset-x-0 border-x border-[#192F44]/8"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Circular Portrait Showcase */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80"
        >
          {/* Outer Fine Geometric Ring */}
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-full border border-[#192F44]/15"
          />
          <span
            aria-hidden="true"
            className="absolute top-6 -right-2 w-3 h-3 rounded-full bg-[#DEC06B] border-2 border-[#FAF8F4]"
          />

          <div className="w-full h-full rounded-full overflow-hidden bg-[#192F44] border-4 border-white shadow-[0_24px_60px_rgba(25,47,68,0.16)]">
            {!imageError ? (
              <img
                src={IMAGES.heroCollaboration}
                alt="Diverse African professionals collaborating around a table in a sunlit modern Kampala office"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#385E7E] to-[#192F44] text-white">
                <Users className="w-10 h-10 text-[#DEC06B] mb-2" aria-hidden="true" />
                <p className="font-display font-bold text-sm">
                  {COMPANY.name}
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Centered Oversized Editorial Headline & Subtitle */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.45,
            delay: shouldReduceMotion ? 0 : 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="text-center max-w-3xl mx-auto -mt-6 sm:-mt-8 relative z-10"
        >
          <h1
            id="hero-heading"
            className="font-display font-extrabold tracking-tight text-[#192F44] text-balance leading-[1.06] text-[clamp(2.15rem,4.8vw,3.95rem)] mb-5"
          >
            Where People Find Purpose.{' '}
            <span className="text-[#92752C]">And Thrive.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#4A5D6E] leading-relaxed max-w-2xl mx-auto mb-7">
            We help people build meaningful careers and help organisations
            unlock the power of their people. Practical expertise, human
            connection and progress that lasts.
          </p>

          {/* Vertical Gold Capsule Scroll Cue matching reference */}
          <div className="flex justify-center mb-12">
            <button
              type="button"
              onClick={() => onNavigate('what-we-do')}
              aria-label="Explore What We Do"
              className="w-10 h-14 rounded-full bg-[#DEC06B] text-[#192F44] inline-flex flex-col items-center justify-center gap-1 shadow-md hover:bg-[#d3b155] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#192F44]"
            >
              <span className="text-[0.55rem] font-display font-extrabold tracking-widest uppercase">
                GO
              </span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        {/* Signature Dark Navy Statement Block with Gold Left Emblem Box */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.45,
            delay: shouldReduceMotion ? 0 : 0.14,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="max-w-4xl mx-auto mb-14"
        >
          <div className="relative bg-[#192F44] text-white rounded-md p-6 sm:p-8 lg:px-10 lg:py-8 shadow-[0_20px_50px_rgba(25,47,68,0.18)] flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            {/* Gold Emblem Square Box */}
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded bg-gradient-to-br from-[#DEC06B] to-[#92752C] p-3 flex flex-col items-center justify-center shrink-0 shadow-lg border border-white/20">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center p-1.5 mb-1.5">
                <img
                  src={OFFICIAL_MARK_SRC}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-display font-extrabold text-[0.625rem] tracking-[0.14em] uppercase text-[#192F44]">
                KAMPALA
              </span>
            </div>

            <div className="text-center sm:text-left">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DEC06B] mb-2">
                HUMAN POTENTIAL, IN MOTION
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-white leading-snug mb-2">
                People Are Not Resources. They Are the Possibility.
              </h2>
              <p className="text-sm text-[#EBF1F6]/85 leading-relaxed">
                For ambitious people. For organisations ready to grow across
                Uganda and beyond.
              </p>
            </div>
          </div>
        </motion.div>

        {/* 4-Column Horizontal Feature Strip with Signature Dot Progress Indicators */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-6 border-t border-[#192F44]/10">
          {HERO_PILLARS.map((item) => (
            <div key={item.title} className="space-y-2.5">
              {/* 4-Dot Gold/Slate Indicator Motif */}
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {[1, 2, 3, 4].map((dot) => (
                  <span
                    key={dot}
                    className={`w-2 h-2 rounded-full ${
                      dot <= item.dots
                        ? 'bg-[#92752C]'
                        : 'border border-[#192F44]/25 bg-transparent'
                    }`}
                  />
                ))}
              </div>
              <h3 className="font-display font-bold text-sm text-[#192F44]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-[0.8125rem] text-[#4A5D6E] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
