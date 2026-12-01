import React from 'react';
import { Phone, MapPin, Globe, MessageSquare } from 'lucide-react';
import { COMPANY, NAV_ITEMS, SERVICES } from '../data/utopiaData';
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
    <footer className="bg-gradient-to-r from-[#DEC06B] via-[#D8B457] to-[#C8A143] text-[#192F44]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          {/* Official Logo Framed + Short Description */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#192F44] rounded-xl"
              aria-label="Utopia — Thrive With Purpose"
            >
              <Logo variant="official" framed />
            </a>

            <p className="text-xs sm:text-sm text-[#192F44]/90 leading-relaxed max-w-sm font-medium">
              {COMPANY.description}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-extrabold text-xs tracking-[0.14em] uppercase text-[#192F44] mb-3.5">
              Navigation
            </h3>
            <ul className="space-y-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    className="inline-flex items-center min-h-[32px] text-xs sm:text-sm font-medium text-[#192F44]/85 hover:text-[#192F44] hover:underline underline-offset-4 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-extrabold text-xs tracking-[0.14em] uppercase text-[#192F44] mb-3.5">
              Services
            </h3>
            <ul className="space-y-1.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-left inline-flex items-center min-h-[32px] text-xs sm:text-sm font-medium text-[#192F44]/85 hover:text-[#192F44] hover:underline underline-offset-4 transition-colors"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Contact Info + Circular Dark Action Icons */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-extrabold text-xs tracking-[0.14em] uppercase text-[#192F44]">
              Connect
            </h3>
            <div className="space-y-2 text-xs sm:text-sm font-medium text-[#192F44]/90">
              <p className="tabular-nums">Telephone: {COMPANY.telephoneDisplay}</p>
              <p>{COMPANY.location}</p>
              <p>{COMPANY.websiteDisplay}</p>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={COMPANY.telephoneHref}
                aria-label="Call Utopia Thrive"
                className="w-10 h-10 rounded-full bg-[#192F44] text-[#DEC06B] inline-flex items-center justify-center hover:bg-[#385E7E] hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={`https://wa.me/${COMPANY.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Utopia Thrive on WhatsApp"
                className="w-10 h-10 rounded-full bg-[#192F44] text-[#DEC06B] inline-flex items-center justify-center hover:bg-[#385E7E] hover:text-white transition-colors"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={COMPANY.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Utopia Thrive website"
                className="w-10 h-10 rounded-full bg-[#192F44] text-[#DEC06B] inline-flex items-center justify-center hover:bg-[#385E7E] hover:text-white transition-colors"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
              </a>
              <span
                aria-hidden="true"
                className="w-10 h-10 rounded-full bg-[#192F44]/10 text-[#192F44] inline-flex items-center justify-center"
              >
                <MapPin className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-10 pt-6 border-t border-[#192F44]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold text-[#192F44]/80">
          <p>
            &copy; {currentYear} {COMPANY.name}. All rights reserved.
          </p>
          <p>{COMPANY.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
