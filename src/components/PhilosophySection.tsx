import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { APPROACH_STEPS } from '../data/utopiaData';

export const PhilosophySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="philosophy-heading"
      className="bg-gradient-to-br from-[#E2C36D] via-[#D8B457] to-[#C8A143] text-[#192F44] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Editorial Quote matching reference golden testimonial/statement band */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto text-center mb-14"
        >
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#192F44]/80 mb-4">
            UTOPIA THRIVE · PEOPLE • PURPOSE • PROGRESS
          </p>
          <h2
            id="philosophy-heading"
            className="font-display font-extrabold tracking-tight text-[#192F44] text-balance leading-[1.12] text-[clamp(1.75rem,3.6vw,2.85rem)]"
          >
            &ldquo;When People Are Given the Right Support, They Don&apos;t Just
            Perform. They Flourish.&rdquo;
          </h2>
        </motion.div>

        {/* 4 Steps Grid cleanly anchored inside the Gold Band */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {APPROACH_STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.35,
                delay: shouldReduceMotion ? 0 : index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-md bg-white/95 text-[#192F44] p-6 shadow-[0_12px_30px_rgba(25,47,68,0.12)] border border-[#192F44]/10 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block font-display font-extrabold text-xs tracking-[0.14em] uppercase px-2.5 py-1 rounded bg-[#192F44] text-[#DEC06B] tabular-nums mb-4">
                  {step.number}
                </span>
                <h3 className="font-display font-extrabold text-lg text-[#192F44] mb-1">
                  {step.title}
                </h3>
                <p className="font-display font-semibold text-sm text-[#385E7E] mb-2">
                  {step.description}
                </p>
              </div>
              <p className="text-xs sm:text-sm text-[#4A5D6E] leading-relaxed">
                {step.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
