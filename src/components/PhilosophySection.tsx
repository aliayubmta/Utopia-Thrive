import React from 'react';
import { Quote } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND_VALUES, COMPANY } from '../data/utopiaData';

export const PhilosophySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="philosophy-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Statement */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#7D6221] mb-2.5">
            BRAND PHILOSOPHY
          </p>
          <h2
            id="philosophy-heading"
            className="font-display font-extrabold tracking-tight text-[#192F44] text-balance leading-[1.14] text-[clamp(1.65rem,3.2vw,2.5rem)]"
          >
            When People Are Given the Right Support, They Don&apos;t Just
            Perform. <span className="text-[#92752C]">They Flourish.</span>
          </h2>
        </div>

        {/* Three Crisp Bordered Cards matching reference 3-card band */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BRAND_VALUES.map((value, index) => (
            <motion.article
              key={value.number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.35,
                delay: shouldReduceMotion ? 0 : index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-md bg-white border border-[#192F44]/10 p-6 sm:p-7 shadow-[0_8px_24px_rgba(16,34,54,0.04)] flex flex-col justify-between"
            >
              <div>
                <Quote
                  className="w-6 h-6 text-[#DEC06B] mb-4"
                  aria-hidden="true"
                />
                <h3 className="font-display font-extrabold text-lg text-[#192F44] mb-2">
                  {value.title}
                </h3>
                <p className="text-sm sm:text-base text-[#4A5D6E] leading-relaxed">
                  {value.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#192F44]/8 flex items-center justify-between text-xs font-semibold text-[#7D6221]">
                <span>{COMPANY.name}</span>
                <span className="tabular-nums text-[#4A5D6E]">
                  Pillar {value.number}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
