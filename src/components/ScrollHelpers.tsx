import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpIcon } from 'lucide-react';

/**
 * Pomoćni elementi za skrolovanje:
 * - ScrollHint: mala animirana strelica pri dnu ekrana koji pokazuje da ima još sadržaja.
 *   Nestaje čim posjetilac prvi put skroluje i ne pojavljuje se ponovo do novog učitavanja stranice.
 * - BackToTop: dugme u donjem desnom uglu koje vraća na vrh, vidljivo kad se skroluje niže.
 */

const HINT_HIDE_AFTER = 40; // px – koliko treba skrolovati da hint nestane
const TOP_BUTTON_AFTER = 500; // px – od kada se prikazuje dugme za povratak na vrh

export function ScrollHint() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Ne prikazuj ako je stranica već skrolovana (npr. otvoren /#kontakt) ili nema šta da se skroluje
    if (window.scrollY > HINT_HIDE_AFTER) return;
    const showTimer = window.setTimeout(() => {
      const scrollable = document.documentElement.scrollHeight > window.innerHeight + 100;
      if (scrollable && window.scrollY <= HINT_HIDE_AFTER) setVisible(true);
    }, 1200);

    const onScroll = () => {
      if (window.scrollY > HINT_HIDE_AFTER) {
        window.clearTimeout(showTimer);
        setVisible(false);
        window.removeEventListener('scroll', onScroll);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(showTimer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible &&
      <motion.button
        type="button"
        key="scroll-hint"
        aria-label="Скролујте доље"
        onClick={() => window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' })}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10, transition: { duration: 0.25 } }}
        transition={{ duration: 0.5 }}
        className="fixed inset-x-0 bottom-4 z-40 mx-auto w-fit p-2 text-[#C41E3A] md:bottom-6">
          <motion.svg
          viewBox="0 0 24 24"
          className="h-6 w-6 drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
            <path d="m6 9 6 6 6-6" />
          </motion.svg>
        </motion.button>
      }
    </AnimatePresence>);

}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > TOP_BUTTON_AFTER);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible &&
      <motion.button
        type="button"
        key="back-to-top"
        aria-label="Назад на врх странице"
        title="Назад на врх"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        initial={{ opacity: 0, scale: 0.8, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8, y: 10 }}
        transition={{ duration: 0.2 }}
        className="fixed bottom-4 right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-[#C41E3A] text-white shadow-lg shadow-black/20 transition-colors hover:bg-[#9B1830] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C41E3A] focus-visible:ring-offset-2 md:bottom-6 md:right-6 md:h-12 md:w-12">
          <ArrowUpIcon className="h-5 w-5" />
        </motion.button>
      }
    </AnimatePresence>);

}
