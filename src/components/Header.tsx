import React, { useEffect, useState } from 'react';
import { Menu, X, Phone, MapPin, ChevronRight } from 'lucide-react';
import { Button } from './ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import type { PageType } from '../App';
import { siteInfo } from '../data/siteInfo';
import { navigate } from '../router';
interface HeaderProps {
  onNavigate?: (page: PageType) => void;
  currentPage: PageType;
}
export function Header({ currentPage }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dok je meni otvoren: stranica ispod se ne skroluje, Escape ga zatvara
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isMobileMenuOpen]);
  // Linkovi su prave adrese ("/o-nama", "/#usluge"); navigate() ih otvara bez ponovnog učitavanja
  const go = (href: string) => {
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
      // mali razmak da se meni zatvori i otključa skrol prije skrolovanja do sekcije
      setTimeout(() => navigate(href), 60);
    } else {
      navigate(href);
    }
  };
  const handleContactClick = () => go('/#kontakt');
  const isSolid = isScrolled || currentPage !== 'home';
  const navLinks = [
  {
    name: 'О нама',
    href: '/o-nama'
  },
  {
    name: 'Услуге',
    href: '/#usluge'
  },
  {
    name: 'Процес',
    href: '/#proces'
  },
  {
    name: 'Галерија',
    href: '/#galerija'
  }];

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isSolid ? 'bg-white/95 backdrop-blur-sm shadow-md py-2 lg:py-3' : 'bg-white/90 backdrop-blur-sm py-2 lg:bg-transparent lg:backdrop-blur-none lg:py-6'}`}>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <div className="flex items-center justify-between">
          {/* Logo */}

          <a
            href="/"
            className="flex items-center"
            aria-label="Лото намјештај – почетна"
            onClick={(e) => {
              e.preventDefault();
              go('/');
            }}>

            <img
              src="/logo_jocin.svg"
              alt="Лото намјештај"
              className="h-12 md:h-14 lg:h-20" />
          </a>


          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                go(link.href);
              }}
              className={`text-sm font-semibold tracking-wide transition-colors hover:text-[#C41E3A] ${isScrolled || currentPage !== 'home' ? 'text-gray-800' : 'text-gray-900'} ${currentPage === 'aboutus' && link.name === 'О нама' ? 'text-[#C41E3A]' : ''}`}>

                {link.name}
              </a>
            )}
            <Button size="sm" onClick={handleContactClick}>
              <Phone className="w-4 h-4 mr-2" />
              Бесплатна консултација
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#C41E3A] text-white shadow-md shadow-[#C41E3A]/30 transition-transform active:scale-95"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Отвори мени"
            aria-expanded={isMobileMenuOpen}>

            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>

    </header>

      {/* Mobile Menu: panel od gornje ivice ekrana, ostatak stranice zamućen */}
      <AnimatePresence>
        {isMobileMenuOpen &&
        <>
            <motion.div
            key="menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-[#2C1810]/40 backdrop-blur-md lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true" />

            <motion.nav
            key="menu-panel"
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-x-0 top-0 z-[70] max-h-[100dvh] overflow-y-auto rounded-b-3xl bg-white shadow-2xl lg:hidden"
            aria-label="Главни мени">

              <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between py-2">
                  <a
                  href="/"
                  className="flex items-center"
                  aria-label="Лото намјештај – почетна"
                  onClick={(e) => {
                    e.preventDefault();
                    go('/');
                  }}>
                    <img src="/logo_jocin.svg" alt="Лото намјештај" className="h-12 md:h-14" />
                  </a>
                  <button
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gray-100 text-gray-900 transition-transform active:scale-95"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Затвори мени">
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <div className="flex flex-col pb-6 pt-2">
                  {navLinks.map((link) =>
                <a
                  key={link.name}
                  href={link.href}
                  className={`flex items-center justify-between border-b border-gray-100 py-3.5 text-lg font-bold ${currentPage === 'aboutus' && link.name === 'О нама' ? 'text-[#C41E3A]' : 'text-gray-900'}`}
                  onClick={(e) => {
                    e.preventDefault();
                    go(link.href);
                  }}>
                      {link.name}
                      <ChevronRight className="h-5 w-5 text-gray-300" />
                    </a>
                )}

                  <Button className="mt-5 w-full" onClick={handleContactClick}>
                    <Phone className="mr-2 h-4 w-4" />
                    Бесплатна консултација
                  </Button>

                  <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
                    <MapPin className="h-4 w-4 shrink-0 text-[#C41E3A]" />
                    {siteInfo.address.street}, Бањалука
                  </div>
                </div>
              </div>
            </motion.nav>
          </>
        }
      </AnimatePresence>
    </>);

}