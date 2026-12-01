import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Users,
  Building2,
  Compass,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND_VALUES, COMPANY, IMAGES } from '../data/utopiaData';

interface AboutSectionProps {
  onExploreApproach: () => void;
}

const SUMMARY_PILLARS = [
  {
    icon: MapPin,
    heading: 'Kampala',
    label: 'Uganda Consultancy Hub',
  },
  {
    icon: Users,
    heading: 'Talent',
    label: 'Thoughtful Recruitment',
  },
  {
    icon: Building2,
    heading: 'Culture',
    label: 'HR & Organisational Growth',
  },
  {
    icon: Compass,
    heading: 'Mentorship',
    label: 'Career Direction & Support',
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({
  onExploreApproach,
}) => {
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="who-we-are"
      aria-labelledby="about-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
        >
          {/* Left Column: Team Collaboration Photograph */}
          <div className="lg:col-span-4 min-w-0">
            <div className="rounded-md overflow-hidden bg-[#EBF1F6] border border-[#192F44]/10 shadow-[0_14px_36px_rgba(16,34,54,0.08)] aspect-[4/3] lg:aspect-[4/4.3]">
              {!imageError ? (
                <img
                  src={IMAGES.heroCollaboration}
                  alt="Diverse Ugandan professionals collaborating around a whiteboard in a sunlit modern office"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <Users className="w-10 h-10 text-[#385E7E] mb-2" aria-hidden="true" />
                  <p className="font-display font-bold text-sm text-[#192F44]">
                    {COMPANY.name}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Center Column: About Narrative, Checkmarks & Dark Navy Button */}
          <div className="lg:col-span-5 min-w-0">
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#7D6221] mb-2.5">
              ABOUT US
            </p>

            <h2
              id="about-heading"
              className="font-display font-extrabold tracking-tight text-[#192F44] text-balance leading-[1.12] text-[clamp(1.65rem,2.8vw,2.35rem)] mb-4"
            >
              People Are Not Resources. They Are the Possibility.
            </h2>

            <p className="text-sm sm:text-[0.9375rem] text-[#4A5D6E] leading-relaxed mb-6">
              At Utopia Thrive, we believe thriving workplaces begin with people
              who feel supported, equipped and inspired to do meaningful work.
              We bring together human resources expertise, career guidance and
              practical development to help individuals and organisations move
              forward with confidence.
            </p>

            <ul className="space-y-3 mb-7">
              {BRAND_VALUES.map((value) => (
                <li key={value.number} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#92752C] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-sm text-[#192F44]">
                    <strong className="font-bold">{value.title}</strong> –{' '}
                    <span className="text-[#4A5D6E]">{value.description}</span>
                  </span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={onExploreApproach}
              className="min-h-[46px] px-6 py-3 rounded bg-[#102236] text-white font-display font-bold text-xs tracking-[0.08em] uppercase inline-flex items-center justify-center gap-2 hover:bg-[#385E7E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#385E7E]"
            >
              <span>Our Approach</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Right Column: Framed Core Pillars Summary Box matching reference */}
          <div className="lg:col-span-3 min-w-0">
            <div className="rounded-md border border-[#192F44]/12 bg-[#FAF8F4]/60 p-6 divide-y divide-[#192F44]/10">
              {SUMMARY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.heading}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-center gap-3.5"
                  >
                    <span className="w-10 h-10 rounded border border-[#92752C]/30 bg-white text-[#92752C] inline-flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display font-extrabold text-lg text-[#192F44] leading-tight">
                        {pillar.heading}
                      </p>
                      <p className="text-xs text-[#4A5D6E]">{pillar.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
