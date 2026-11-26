import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { WhyUs } from './components/WhyUs';
import { Process } from './components/Process';
import { Gallery } from './components/Gallery';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BackToTop, ScrollHint } from './components/ScrollHelpers';
import { ServiceGalleryPage } from './pages/ServiceGalleryPage';
import { AboutUsPage } from './pages/AboutUsPage';
import type { CategoryId } from './data/projects';
import { navigate, parseLocation, pathFor, subscribe, upgradeLegacyHash, type PageType, type Route } from './router';
import { applyMeta } from './seo';

export type { PageType } from './router';

const currentRoute = () => parseLocation(window.location.pathname, window.location.hash);

const scrollToSection = (id: string) => {
  setTimeout(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, 100);
};

export function App() {
  const [route, setRoute] = useState<Route>(() => {
    upgradeLegacyHash();
    return currentRoute();
  });

  // Promjena adrese (klik na link, dugme Nazad/Naprijed u pregledniku)
  useEffect(
    () =>
      subscribe(() => {
        const next = currentRoute();
        setRoute(next);
        if (next.anchor) {
          scrollToSection(next.anchor);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }),
    []
  );

  useEffect(() => {
    // Ako se sajt otvori direktno na sekciji (npr. /#kontakt)
    if (route.anchor) scrollToSection(route.anchor);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Naslov i opis stranice za Google / dijeljenje linka
  useEffect(() => {
    applyMeta(route);
  }, [route.page, route.projectId]);

  const navigateTo = useCallback((page: PageType, projectId?: string) => {
    navigate(pathFor(page, projectId));
  }, []);

  const goHome = useCallback(() => navigateTo('home'), [navigateTo]);

  const goToSection = useCallback((id: string) => navigate(`/#${id}`), []);

  const goToContact = useCallback(() => goToSection('kontakt'), [goToSection]);
  const goToGallery = useCallback(() => goToSection('galerija'), [goToSection]);

  const openProject = useCallback(
    (category: CategoryId, projectId: string) => navigateTo(category, projectId),
    [navigateTo]
  );

  const { page } = route;

  return (
    <div className="min-h-screen overflow-x-hidden bg-white font-['Montserrat',sans-serif] text-gray-900 selection:bg-[#C41E3A] selection:text-white">
      <Header onNavigate={navigateTo} currentPage={page} />
      <main>
        {page === 'home' ? (
          <>
            <Hero />
            <Services onNavigate={navigateTo} />
            <WhyUs />
            <Process />
            <Gallery onOpenProject={openProject} onOpenCategory={(category) => navigateTo(category)} />
            <ContactSection />
          </>
        ) : page === 'aboutus' ? (
          <AboutUsPage onBack={goHome} onContact={goToContact} onNavigateGallery={goToGallery} />
        ) : (
          <ServiceGalleryPage
            key={page}
            serviceType={page}
            projectId={route.projectId}
            onOpenProject={(id) => navigateTo(page, id)}
            onCloseProject={() => navigateTo(page)}
            onBack={goHome}
            onContact={goToContact}
          />
        )}
      </main>
      <Footer onNavigate={navigateTo} />
      <ScrollHint />
      <BackToTop />
    </div>
  );
}
