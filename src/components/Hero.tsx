import React, { useState } from 'react';
import {
  ArrowRight,
  Users,
  Compass,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { IMAGES } from '../data/utopiaData';

interface HeroProps {
  onNavigate: (id: string) => void;
}

const TRUST_BAR_ITEMS = [
  {
    icon: Users,
    title: 'PEOPLE-FIRST',
    description: 'Human-centred solutions for a changing world.',
  },
  {
    icon: Compass,
    title: 'PURPOSE-LED GROWTH',
    description: 'Careers and organisations moving forward.',
  },
  {
    icon: ShieldCheck,
    title: 'PRACTICAL EXPERTISE',
    description: 'Clearer people practices and stronger teams.',
  },
  {
    icon: TrendingUp,
    title: 'LASTING PROGRESS',
    description: 'For ambitious people and growing workplaces.',
  },
];

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="home" aria-labelledby="hero-heading">
      {/* Upper Deep Navy Corporate Hero with Blended Right-Side Editorial Photo */}
      <div className="relative bg-[#102236] text-white overflow-hidden">
        {/* Right-aligned editorial photography seamlessly blended into dark navy */}
        {!imageError && (
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 right-0 w-[58%]"
          >
            <img
              src={IMAGES.aboutMentorship}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#102236] via-[#102236]/75 to-[#102236]/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102236]/60 via-transparent to-[#102236]/30" />
          </div>
        )}

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 min-w-0"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-[#DEC06B]" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#DEC06B]">
                  HUMAN POTENTIAL, IN MOTION
                </p>
              </div>

              <h1
                id="hero-heading"
                className="font-display font-extrabold tracking-tight text-white text-balance leading-[1.08] text-[clamp(2.15rem,4.4vw,3.65rem)] mb-5"
              >
                Where People Find Purpose.{' '}
                <span className="text-[#DEC06B]">And Thrive.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#EBF1F6]/90 leading-relaxed max-w-xl mb-8">
                We help people build meaningful careers and help organisations
                unlock the power of their people. Practical expertise, human
                connection and progress that lasts.
              </p>

              {/* Signature Dual Rectangular Buttons matching reference */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('what-we-do')}
                  className="min-h-[48px] px-7 py-3 rounded bg-[#B89347] text-white font-display font-bold text-xs sm:text-sm tracking-[0.08em] uppercase inline-flex items-center justify-center hover:bg-[#9E7C38] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DEC06B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#102236]"
                >
                  Explore What We Do
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('who-we-are')}
                  className="min-h-[48px] px-6 py-3 rounded border border-white/35 bg-white/5 text-white font-display font-bold text-xs sm:text-sm tracking-[0.08em] uppercase inline-flex items-center justify-center gap-2 hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#102236]"
                >
                  <span>Discover Utopia Thrive</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            {/* Mobile/Tablet Framed Photo */}
            <div className="lg:hidden">
              <div className="rounded-md overflow-hidden border border-white/15 bg-[#192F44] aspect-[16/10] shadow-xl">
                {!imageError ? (
                  <img
                    src={IMAGES.aboutMentorship}
                    alt="HR consultant and professional smiling while reviewing a career plan together"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6">
                    <Users className="w-10 h-10 text-[#DEC06B]" aria-hidden="true" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column White Trust Anchor Bar matching reference */}
      <div className="bg-white border-b border-[#192F44]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#192F44]/10">
            {TRUST_BAR_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="py-5 sm:px-5 first:sm:pl-0 last:sm:pr-0 flex items-start gap-3.5"
                >
                  <span className="w-10 h-10 rounded border border-[#92752C]/30 bg-[#FAF8F4] text-[#92752C] inline-flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-display font-extrabold text-xs tracking-[0.08em] uppercase text-[#192F44]">
                      {item.title}
                    </h2>
                    <p className="text-xs text-[#4A5D6E] leading-relaxed mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
