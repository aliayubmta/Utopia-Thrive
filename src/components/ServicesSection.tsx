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
import { SERVICES, ServiceItem } from '../data/utopiaData';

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

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="what-we-do"
      aria-labelledby="services-heading"
      className="bg-[#FAF8F4] py-16 sm:py-20 lg:py-24 border-b border-[#192F44]/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#7D6221] mb-2.5">
            OUR SERVICES
          </p>
          <h2
            id="services-heading"
            className="font-display font-extrabold tracking-tight text-[#192F44] text-balance leading-[1.12] text-[clamp(1.75rem,3.3vw,2.6rem)] mb-3"
          >
            People Solutions for Every Stage of Growth.
          </h2>
          <p className="text-sm sm:text-base text-[#4A5D6E] leading-relaxed">
            Whether you are building a career, growing a team or strengthening
            an organisation, we help turn potential into practical progress.
          </p>
        </div>

        {/* Crisp Bordered White Service Cards Grid matching reference */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.iconName];
            return (
              <motion.button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service.title)}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.35,
                  delay: shouldReduceMotion ? 0 : index * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group text-center h-full flex flex-col items-center justify-between p-7 sm:p-8 rounded-md bg-white border border-[#192F44]/10 shadow-[0_6px_22px_rgba(16,34,54,0.04)] hover:border-[#B89347] hover:shadow-[0_14px_34px_rgba(16,34,54,0.08)] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#385E7E]"
              >
                <div className="flex flex-col items-center">
                  <span className="w-12 h-12 rounded flex items-center justify-center text-[#92752C] mb-4 group-hover:scale-105 transition-transform">
                    <Icon className="w-7 h-7 stroke-[1.6]" aria-hidden="true" />
                  </span>

                  <p className="text-[0.6875rem] font-semibold tracking-[0.14em] uppercase text-[#4A5D6E] tabular-nums mb-1.5">
                    {service.number} · {service.category}
                  </p>

                  <h3 className="font-display font-bold text-lg text-[#192F44] mb-2.5 group-hover:text-[#385E7E] transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[#4A5D6E] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-display font-bold tracking-[0.1em] uppercase text-[#192F44] group-hover:text-[#7D6221] transition-colors">
                  <span>Enquire Now</span>
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
