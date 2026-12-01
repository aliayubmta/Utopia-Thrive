import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface PurposeBannerProps {
  onExploreServices: () => void;
  onStartConversation: () => void;
}

export const PurposeBanner: React.FC<PurposeBannerProps> = ({
  onExploreServices,
  onStartConversation,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="who-we-are"
      aria-labelledby="welcome-heading"
      className="relative bg-gradient-to-br from-[#E2C36D] via-[#D8B457] to-[#C8A143] text-[#192F44] py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Subtle geometric accent circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute -top-20 -right-20 w-80 h-80 rounded-full border border-[#192F44]/10"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#192F44]/80 mb-3">
            A BETTER WAY TO GROW
          </p>

          <h2
            id="welcome-heading"
            className="font-display font-extrabold tracking-tight text-[#192F44] text-balance leading-[1.12] text-[clamp(1.75rem,3.5vw,2.75rem)] mb-5"
          >
            Great Organisations Don&apos;t Just Manage People. They Help People
            Become Great.
          </h2>

          <p className="text-base sm:text-[1.0625rem] text-[#192F44]/90 leading-relaxed max-w-2xl mx-auto mb-8">
            At Utopia Thrive, we believe thriving workplaces begin with people
            who feel supported, equipped and inspired to do meaningful work. We
            bring together human resources expertise, career guidance and
            practical development to help individuals and organisations move
            forward with confidence.
          </p>

          {/* Dual Dark Navy Pill Buttons matching reference gold banner */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onExploreServices}
              className="min-h-[46px] px-7 py-3 rounded-full bg-[#192F44] text-white font-display font-bold text-xs sm:text-sm tracking-wide uppercase hover:bg-[#27455F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#192F44] focus-visible:ring-offset-2 focus-visible:ring-offset-[#D8B457]"
            >
              Explore What We Do
            </button>

            <button
              type="button"
              onClick={onStartConversation}
              className="min-h-[46px] px-7 py-3 rounded-full bg-[#192F44] text-[#DEC06B] font-display font-bold text-xs sm:text-sm tracking-wide uppercase hover:bg-[#27455F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#192F44] focus-visible:ring-offset-2 focus-visible:ring-offset-[#D8B457]"
            >
              Start a Conversation
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
