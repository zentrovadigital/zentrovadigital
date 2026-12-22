/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { PricingSection } from './components/PricingSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { SERVICE_OPTIONS, type CaseStudy } from './data/agencyData';
import { AureliaResidencesPage } from './pages/AureliaResidencesPage';
import { LumiereClinicPage } from './pages/LumiereClinicPage';
import {
  parseRouteFromHash,
  routeToHash,
  type AppRoute,
} from './utils/caseStudies';

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRouteFromHash(window.location.hash) : 'zentrova'
  );
  const [selectedService, setSelectedService] = useState<string>(SERVICE_OPTIONS[0]);
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);

  useEffect(() => {
    const syncRoute = () => {
      setRoute(parseRouteFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  const navigateTo = useCallback((nextRoute: AppRoute) => {
    setActiveCaseStudy(null);
    window.location.hash = routeToHash(nextRoute);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleBackToZentrova = useCallback(() => {
    navigateTo('zentrova');
    window.setTimeout(() => {
      document.getElementById('work')?.scrollIntoView({ behavior: 'instant' });
    }, 50);
  }, [navigateTo]);

  const scrollToContactWithService = useCallback((serviceOption: string) => {
    setSelectedService(serviceOption);
    setFocusTrigger((prev) => prev + 1);
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBookAudit = useCallback(() => {
    scrollToContactWithService(SERVICE_OPTIONS[0]);
  }, [scrollToContactWithService]);

  const handleStartSimilar = useCallback(
    (formOption: string) => {
      setActiveCaseStudy(null);
      window.setTimeout(() => {
        scrollToContactWithService(formOption);
      }, 60);
    },
    [scrollToContactWithService]
  );

  if (route === 'aurelia-residences') {
    return <AureliaResidencesPage onBackToZentrova={handleBackToZentrova} />;
  }

  if (route === 'lumiere-dental') {
    return <LumiereClinicPage onBackToZentrova={handleBackToZentrova} />;
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0A0A0C] text-[#F5F5F7]">
      <Navbar onBookAudit={handleBookAudit} />

      <main>
        <Hero onPrimaryCta={handleBookAudit} />
        <ServicesSection onSelectService={scrollToContactWithService} />
        <PortfolioSection
          onOpenCaseStudy={setActiveCaseStudy}
          onOpenLivePage={navigateTo}
        />
        <ProcessSection />
        <PricingSection onSelectTier={scrollToContactWithService} />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
          focusTrigger={focusTrigger}
        />
      </main>

      <Footer />

      <CaseStudyModal
        study={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onStartSimilar={handleStartSimilar}
        onOpenLivePage={navigateTo}
      />
    </div>
  );
}
