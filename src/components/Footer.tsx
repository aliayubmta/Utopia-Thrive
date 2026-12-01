import React from 'react';
import { Phone, MapPin, Globe, ArrowUpRight } from 'lucide-react';
import { APPROACH_STEPS, COMPANY, NAV_ITEMS, SERVICES } from '../data/utopiaData';
import { Logo } from './Logo';

interface FooterProps {
  onNavigate: (id: string) => void;
  onSelectService: (serviceTitle: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onSelectService,
}) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0E1D2D] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Official Logo Framed + Short Description */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center justify-center rounded-xl bg-white px-4 py-3 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DEC06B]"
              aria-label="Utopia — Thrive With Purpose"
            >
              <Logo variant="official" />
            </a>

            <p className="text-xs sm:text-sm text-[#EBF1F6]/80 leading-relaxed max-w-sm">
              {COMPANY.description}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-xs tracking-[0.14em] uppercase text-[#DEC06B] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="inline-flex items-center min-h-[32px] text-xs sm:text-sm text-[#EBF1F6]/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-xs tracking-[0.14em] uppercase text-[#DEC06B] mb-4">
              Services
            </h3>
            <ul className="space-y-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-left inline-flex items-center min-h-[32px] text-xs sm:text-sm text-[#EBF1F6]/80 hover:text-white transition-colors"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Approach & Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-xs tracking-[0.14em] uppercase text-[#DEC06B] mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[#EBF1F6]/80 mb-5">
              <li>
                <a
                  href={COMPANY.telephoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#DEC06B] shrink-0" aria-hidden="true" />
                  <span>{COMPANY.telephoneDisplay}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#DEC06B] shrink-0" aria-hidden="true" />
                <span>{COMPANY.location}</span>
              </li>
              <li>
                <a
                  href={COMPANY.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Globe className="w-4 h-4 text-[#DEC06B] shrink-0" aria-hidden="true" />
                  <span>{COMPANY.websiteDisplay}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#DEC06B]" aria-hidden="true" />
                </a>
              </li>
            </ul>

            <p className="text-[0.6875rem] font-semibold tracking-[0.14em] uppercase text-[#DEC06B]">
              {APPROACH_STEPS.map((s) => s.title).join(' · ')}
            </p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#EBF1F6]/65">
          <p>
            &copy; {currentYear} {COMPANY.name}. All Rights Reserved.
          </p>
          <p className="text-[#EBF1F6]/85 font-medium">
            {COMPANY.tagline} · {COMPANY.location}
          </p>
        </div>
      </div>
    </footer>
  );
};
