import React, { useState } from 'react';
import { Check, Users } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { BRAND_VALUES, IMAGES } from '../data/utopiaData';

export const ApproachSection: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="our-approach"
      aria-labelledby="approach-heading"
      className="bg-[#FAF8F4] py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Bold Approach Heading */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 min-w-0"
          >
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#7D6221] mb-3">
              THE UTOPIA THRIVE APPROACH
            </p>
            <h2
              id="approach-heading"
              className="font-display font-extrabold tracking-tight text-[#192F44] text-balance leading-[1.1] text-[clamp(1.75rem,3vw,2.5rem)] mb-4"
            >
              Clear Thinking. Human Connection. Meaningful Action.
            </h2>
            <p className="text-sm sm:text-base text-[#4A5D6E] leading-relaxed">
              Every engagement starts with listening carefully and designing
              solutions grounded in real people and real outcomes.
            </p>
          </motion.div>

          {/* Center Column: Framed Mentorship Portrait with Gold Checkmark Seal */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.4,
              delay: shouldReduceMotion ? 0 : 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-4 min-w-0 flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              {/* Subtle Gold Dot Motif */}
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-1.5 absolute -top-5 left-4"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#DEC06B]" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#92752C]" />
              </div>

              <div className="rounded-lg overflow-hidden bg-white shadow-[0_20px_50px_rgba(25,47,68,0.12)] border border-[#192F44]/10 aspect-[4/4.2]">
                {!imageError ? (
                  <img
                    src={IMAGES.aboutMentorship}
                    alt="African HR consultant guiding professionals during a collaborative mentorship session"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EBF1F6] to-[#FAF8F4]">
                    <Users className="w-12 h-12 text-[#385E7E] mb-3" aria-hidden="true" />
                    <p className="font-display font-bold text-lg text-[#192F44]">
                      Human-Centred Growth
                    </p>
                  </div>
                )}
              </div>

              {/* Gold Checkmark Circular Badge matching reference */}
              <div
                aria-hidden="true"
                className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-[#DEC06B] text-[#192F44] border-4 border-[#FAF8F4] shadow-md flex items-center justify-center"
              >
                <Check className="w-5 h-5 stroke-[2.75]" />
              </div>
            </div>
          </motion.div>

          {/* Right Column: Three Checkmark Value Items matching reference */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.4,
              delay: shouldReduceMotion ? 0 : 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="lg:col-span-4 min-w-0 space-y-6 pt-4 lg:pt-0"
          >
            {BRAND_VALUES.map((value) => (
              <div key={value.number} className="flex items-start gap-3.5">
                <span className="mt-0.5 w-6 h-6 rounded-full bg-[#DEC06B] text-[#192F44] inline-flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 stroke-[2.75]" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display font-bold text-base text-[#192F44]">
                    {value.title}
                  </h3>
                  <p className="text-sm text-[#4A5D6E] leading-relaxed mt-0.5">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
