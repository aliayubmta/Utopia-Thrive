import React from 'react';
import {
  Users,
  Building2,
  Compass,
  BookOpen,
  Briefcase,
  HeartHandshake,
  ArrowRight,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { IMAGES, SERVICES, ServiceItem } from '../data/utopiaData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const iconMap: Record<ServiceItem['iconName'], React.ComponentType<{ className?: string }>> = {
  users: Users,
  building: Building2,
  compass: Compass,
  bookOpen: BookOpen,
  briefcase: Briefcase,
  heartHandshake: HeartHandshake,
};

type TileVariant = 'navy' | 'photo-hero' | 'gold' | 'slate' | 'photo-about' | 'navy-accent';

const tileVariants: TileVariant[] = [
  'navy',
  'photo-hero',
  'gold',
  'slate',
  'photo-about',
  'navy-accent',
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="what-we-do"
      aria-labelledby="services-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header with 3-Dot Motif */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#7D6221] mb-2.5">
              HOW WE HELP YOU THRIVE
            </p>
            <h2
              id="services-heading"
              className="font-display font-extrabold tracking-tight text-[#192F44] text-balance leading-[1.1] text-[clamp(1.75rem,3.4vw,2.75rem)] mb-3"
            >
              People Solutions for Every Stage of Growth.
            </h2>
            <p className="text-sm sm:text-base text-[#4A5D6E] leading-relaxed">
              Whether you are building a career, growing a team or
              strengthening an organisation, we help turn potential into
              practical progress.
            </p>
          </div>

          <div
            aria-hidden="true"
            className="hidden md:flex items-center gap-2 shrink-0 pb-2"
          >
            <span className="w-3 h-3 rounded-full bg-[#DEC06B]" />
            <span className="w-4 h-4 rounded-full bg-[#D4B054]" />
            <span className="w-5 h-5 rounded-full bg-[#92752C]" />
          </div>
        </div>

        {/* Signature Asymmetric Bento Mosaic Grid matching reference */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.iconName];
            const variant = tileVariants[index] ?? 'navy';
            const isGold = variant === 'gold';
            const isPhoto = variant === 'photo-hero' || variant === 'photo-about';
            const photoSrc =
              variant === 'photo-hero'
                ? IMAGES.heroCollaboration
                : IMAGES.aboutMentorship;

            const surfaceClass =
              variant === 'navy' || variant === 'navy-accent'
                ? 'bg-[#192F44] text-white'
                : variant === 'slate'
                  ? 'bg-[#385E7E] text-white'
                  : variant === 'gold'
                    ? 'bg-gradient-to-br from-[#DEC06B] to-[#C8A143] text-[#192F44]'
                    : 'bg-[#192F44] text-white';

            return (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.title)}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.35,
                  delay: shouldReduceMotion ? 0 : index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative overflow-hidden rounded-md text-left min-h-[260px] sm:min-h-[290px] p-6 sm:p-7 flex flex-col justify-between shadow-[0_12px_30px_rgba(25,47,68,0.08)] hover:-translate-y-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#385E7E] ${surfaceClass}`}
              >
                {isPhoto && (
                  <>
                    <img
                      src={photoSrc}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="pointer-events-none absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#192F44]/95 via-[#192F44]/75 to-[#192F44]/45"
                    />
                  </>
                )}

                {/* Top Bar: Index + Icon */}
                <div className="relative z-10 flex items-center justify-between gap-4">
                  <span
                    className={`text-xs font-bold tracking-[0.14em] uppercase tabular-nums ${
                      isGold ? 'text-[#192F44]/80' : 'text-[#DEC06B]'
                    }`}
                  >
                    {service.number} · {service.category}
                  </span>
                  <span
                    className={`w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0 ${
                      isGold
                        ? 'bg-[#192F44] text-[#DEC06B]'
                        : 'bg-white/10 border border-white/15 text-[#DEC06B]'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>

                {/* Bottom Content: Title, Description, Arrow */}
                <div className="relative z-10 mt-6">
                  <h3
                    className={`font-display font-extrabold text-xl leading-snug mb-2 ${
                      isGold ? 'text-[#192F44]' : 'text-white'
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed mb-4 ${
                      isGold ? 'text-[#192F44]/90' : 'text-[#EBF1F6]/85'
                    }`}
                  >
                    {service.description}
                  </p>
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase ${
                      isGold ? 'text-[#192F44]' : 'text-[#DEC06B]'
                    }`}
                  >
                    <span>Enquire</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
