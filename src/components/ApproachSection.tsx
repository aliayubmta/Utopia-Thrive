import React from 'react';
import { Headphones, Compass, ClipboardList, TrendingUp } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { APPROACH_STEPS } from '../data/utopiaData';

const stepIcons = [Headphones, Compass, ClipboardList, TrendingUp];

export const ApproachSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="our-approach"
      aria-labelledby="approach-heading"
      className="bg-[#FAF8F4] py-16 sm:py-20 lg:py-24 border-y border-[#192F44]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#7D6221] mb-2.5">
            THE UTOPIA THRIVE APPROACH
          </p>
          <h2
            id="approach-heading"
            className="font-display font-extrabold tracking-tight text-[#192F44] text-balance leading-[1.12] text-[clamp(1.75rem,3.3vw,2.6rem)]"
          >
            Clear Thinking. Human Connection. Meaningful Action.
          </h2>
        </div>

        {/* 4 Connected Navy Circles with Top-Centered Numbered Gold Badges */}
        <div className="relative">
          {/* Connecting hairline across circles on desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-[#92752C]/35"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {APPROACH_STEPS.map((step, index) => {
              const Icon = stepIcons[index] ?? Compass;
              return (
                <motion.div
                  key={step.number}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.35,
                    delay: shouldReduceMotion ? 0 : index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Numbered Gold Badge perched above Navy Circle */}
                  <div className="relative mb-5">
                    <span className="relative z-20 -mb-3 mx-auto w-7 h-7 rounded-full bg-[#B89347] text-white font-display font-extrabold text-xs tabular-nums flex items-center justify-center shadow-sm border-2 border-[#FAF8F4]">
                      {index + 1}
                    </span>
                    <div className="relative z-10 w-18 h-18 rounded-full bg-[#102236] text-white flex items-center justify-center shadow-[0_12px_28px_rgba(16,34,54,0.16)] border-4 border-white">
                      <Icon className="w-7 h-7 stroke-[1.75]" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-display font-extrabold text-sm tracking-[0.1em] uppercase text-[#192F44] mb-1.5">
                    {step.number} – {step.title}
                  </h3>

                  <p className="font-display font-semibold text-sm text-[#7D6221] mb-1.5">
                    {step.description}
                  </p>

                  <p className="text-xs sm:text-sm text-[#4A5D6E] leading-relaxed max-w-xs">
                    {step.detail}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
