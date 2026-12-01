import { useCallback, useEffect, useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PurposeBanner } from './components/PurposeBanner';
import { ServicesSection } from './components/ServicesSection';
import { ApproachSection } from './components/ApproachSection';
import { PhilosophySection } from './components/PhilosophySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileContactCta } from './components/MobileContactCta';
import { NAV_ITEMS, SERVICES } from './data/utopiaData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES[0].title,
  );
  const [contactFocusTrigger, setContactFocusTrigger] = useState<number>(0);

  const navigateToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    target.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });

    if (sectionId === 'contact') {
      setContactFocusTrigger((prev) => prev + 1);
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setSelectedService(serviceTitle);
      navigateToSection('contact');
    },
    [navigateToSection],
  );

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#192F44]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#DEC06B] focus:text-[#192F44] focus:font-bold"
      >
        Skip to main content
      </a>

      <AnnouncementBar />
      <Navbar activeSection={activeSection} onNavigate={navigateToSection} />

      <main id="main-content" className="flex-1">
        <Hero onNavigate={navigateToSection} />
        <PurposeBanner
          onExploreServices={() => navigateToSection('what-we-do')}
          onStartConversation={() => navigateToSection('contact')}
        />
        <ServicesSection onSelectService={handleSelectService} />
        <ApproachSection />
        <PhilosophySection />
        <ContactSection
          preselectedService={selectedService}
          focusTrigger={contactFocusTrigger}
        />
      </main>

      <Footer
        onNavigate={navigateToSection}
        onSelectService={handleSelectService}
      />

      <MobileContactCta onContactClick={() => navigateToSection('contact')} />
    </div>
  );
}
