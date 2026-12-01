import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { COMPANY, NAV_ITEMS } from '../data/utopiaData';
import { Logo } from './Logo';

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
    id: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#192F44]/10 shadow-[0_4px_24px_rgba(25,47,68,0.06)]'
          : 'bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#192F44]/8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[4.5rem] flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Zone */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#385E7E] rounded-lg py-1 shrink-0"
          aria-label="Utopia Thrive — Back to top"
        >
          <Logo variant="horizontal" showDescriptor compactOnMobile />
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#385E7E] rounded ${
                  isActive
                    ? 'text-[#192F44] font-semibold'
                    : 'text-[#4A5D6E] hover:text-[#192F44]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#92752C] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Gold Pill Primary CTA matching reference header + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#DEC06B] text-[#192F44] text-sm font-display font-bold whitespace-nowrap shrink-0 hover:bg-[#d3b155] shadow-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#192F44] focus-visible:ring-offset-2"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#192F44]/15 bg-white text-[#192F44] hover:bg-[#EBF1F6] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#385E7E]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-4rem)] sm:h-[calc(100dvh-4.5rem)] z-50 bg-[#192F44] text-white overflow-y-auto shadow-2xl"
          >
            <div className="px-5 py-7 flex flex-col justify-between min-h-full gap-8">
              <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      className={`min-h-[48px] px-4 py-3 rounded-xl flex items-center justify-between text-lg font-display font-bold transition-colors duration-150 ${
                        isActive
                          ? 'bg-[#27455F] text-[#DEC06B]'
                          : 'text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        className={`w-4 h-4 ${
                          isActive ? 'text-[#DEC06B]' : 'text-white/50'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </nav>

              <div className="pt-6 border-t border-white/10 space-y-4">
                <a
                  href="#contact"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#DEC06B] text-[#192F44] font-display font-bold text-base hover:bg-[#e7ce84] transition-colors"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={COMPANY.telephoneHref}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 text-sm text-[#EBF1F6] hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#DEC06B]" aria-hidden="true" />
                  <span>{COMPANY.telephoneDisplay}</span>
                </a>
                <p className="text-center text-xs tracking-[0.14em] text-white/60 uppercase">
                  {COMPANY.location} · {COMPANY.tagline}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
