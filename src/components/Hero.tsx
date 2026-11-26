import React, { useState } from 'react';
import { Button } from './ui/Button';
import { motion } from 'framer-motion';
import { UserCheck, MonitorCheck, Grid2x2Check, ArrowRight } from 'lucide-react';
import heroKitchen from '../assets/hero/hero-kuhinja.jpg?w=1400&format=webp&quality=88&imagetools';
import heroTvWall from '../assets/hero/hero-tv-zid.jpg?w=900&format=webp&quality=88&imagetools';
import heroDarkKitchen from '../assets/hero/hero-tamna-kuhinja.jpg?w=1600&format=webp&quality=88&imagetools';
import hero2Kitchen from '../assets/hero/hero2-kuhinja-ostrvo.jpg?w=1400&format=webp&quality=88&imagetools';
import hero2Living from '../assets/hero/hero2-dnevna-pregrada.jpg?w=1200&format=webp&quality=88&imagetools';
import hero2Bedroom from '../assets/hero/hero2-spavaca-hrast.jpg?w=900&format=webp&quality=88&imagetools';
import hero3Kitchen from '../assets/hero/hero3-kuhinja-orah.jpg?w=1400&format=webp&quality=88&imagetools';
import hero3TvWall from '../assets/hero/hero3-tv-zid-mermer.jpg?w=900&format=webp&quality=88&imagetools';
import hero3Wardrobe from '../assets/hero/hero3-plakar-hodnik.jpg?w=900&format=webp&quality=88&imagetools';

type HeroImage = { src: string; alt: string };

/**
 * Tri unaprijed složena kolaža naslovne. Pri svakom učitavanju stranice nasumično se bira jedan,
 * a preglednik preuzima samo slike izabranog seta (sajt ostaje jednako lagan).
 * Redoslijed u setu: [velika lijevo, gore desno, dolje desno].
 */
const heroSets: [HeroImage, HeroImage, HeroImage][] = [
[
{ src: heroKitchen, alt: 'Кухиња по мјери са витринама у плавој и храсту' },
{ src: heroTvWall, alt: 'ТВ зид у храсту са LED освјетљењем' },
{ src: heroDarkKitchen, alt: 'Тамна кухиња са острвом у храсту' }],

[
{ src: hero2Kitchen, alt: 'Бијела кухиња са острвом и трпезаријским столом у храсту' },
{ src: hero2Living, alt: 'Дневна соба са регалом-преградом и LED освјетљењем' },
{ src: hero2Bedroom, alt: 'Спаваћа соба са зидним панелом у храсту' }],

[
{ src: hero3Kitchen, alt: 'Кухиња у декору ораха са витрином и шанком' },
{ src: hero3TvWall, alt: 'ТВ зид са мермерним панелом и летвицама' },
{ src: hero3Wardrobe, alt: 'Плакар у ходнику са уграђеним ручкама' }]];



export function Hero() {
  // bira se jednom po učitavanju i ostaje isti do sljedećeg učitavanja
  const [[mainImage, topImage, bottomImage]] = useState(
    () => heroSets[Math.floor(Math.random() * heroSets.length)]
  );
  return (
    <div className="relative flex items-center pt-20 pb-10 sm:pt-24 sm:pb-14 lg:min-h-screen lg:pt-32 lg:pb-16 overflow-hidden bg-[#FBF8F5]">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#F5E6D3] hidden lg:block" />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-6 sm:gap-10 lg:gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{
              opacity: 0,
              x: -30
            }}
            animate={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.8,
              ease: 'easeOut'
            }}>

            <div className="mb-4 flex flex-wrap gap-2 md:mb-6">
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#C41E3A]/10 px-3 py-1 text-xs font-bold text-[#C41E3A] sm:text-sm">
                <span className="block h-2 w-2 shrink-0 rounded-full bg-[#C41E3A]" aria-hidden="true"></span>
                <span>5000+ <span className="sm:hidden">пројеката</span><span className="hidden sm:inline">реализованих пројеката</span></span>
              </span>
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#C41E3A]/10 px-3 py-1 text-xs font-bold text-[#C41E3A] sm:text-sm">
                <span className="block h-2 w-2 shrink-0 rounded-full bg-[#C41E3A]" aria-hidden="true"></span>
                30+ година искуства
              </span>
            </div>
            <h1 className="text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-3 md:mb-6 tracking-tight">
              Ентеријери Лото намјештај
            </h1>

            <p className="text-[15px] sm:text-lg md:text-xl text-gray-600 mb-5 md:mb-8 max-w-lg leading-relaxed">
            Преко 30 година искуства у производњи намјештаја по мјери — комплетна реализација од идеје до уградње.
            </p>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-row sm:gap-4">
              <Button
                size="lg"
                className="max-sm:px-3 max-sm:text-[15px]"
                onClick={() =>
                  document.getElementById('kontakt')?.scrollIntoView({
                    behavior: 'smooth'
                  })
                }>

                  Затражите понуду
                <ArrowRight className="ml-2 hidden w-5 h-5 sm:block" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="max-sm:px-3 max-sm:text-[15px]"
                onClick={() =>
                  document.getElementById('galerija')?.scrollIntoView({
                    behavior: 'smooth'
                  })
                }>

<span className="sm:hidden">Наши радови</span>
                <span className="hidden sm:inline">Погледајте наше радове</span>
              </Button>
            </div>

            <div className="mt-10 mb-2 hidden max-w-lg flex-col gap-3 text-base font-medium leading-snug text-gray-600 sm:flex md:mt-20 md:mb-8 md:gap-5 md:text-xl md:text-gray-500">
              <div className="flex items-center gap-3">
                <Grid2x2Check className="h-5 w-5 shrink-0 text-[#C41E3A] md:h-6 md:w-6" />
                Широк избор материјала и декора
              </div>
              <div className="flex items-center gap-3">
                <MonitorCheck className="h-5 w-5 shrink-0 text-[#C41E3A] md:h-6 md:w-6" />
                Рјешења прилагођена вашем буџету
              </div>
              <div className="flex items-center gap-3">
                <UserCheck className="h-5 w-5 shrink-0 text-[#C41E3A] md:h-6 md:w-6" />
                Гаранција и подршка након уградње
              </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 0.8,
              delay: 0.2,
              ease: 'easeOut'
            }}
            className="relative">

            <div className="relative aspect-[4/3] sm:aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-2xl overflow-hidden shadow-xl md:shadow-2xl">
              {/* Kolaž stvarnih radova (slike su obrađene za naslovnu: src/assets/hero) */}
              <div className="grid h-full w-full grid-cols-[3fr_2fr] grid-rows-2 gap-1.5 md:gap-2 bg-white">
                <img
                  src={mainImage.src}
                  alt={mainImage.alt}
                  className="row-span-2 h-full w-full object-cover" />
                <img
                  src={topImage.src}
                  alt={topImage.alt}
                  className="h-full w-full object-cover" />
                <img
                  src={bottomImage.src}
                  alt={bottomImage.alt}
                  className="h-full w-full object-cover" />
              </div>


              {/* Floating Badge */}
              <motion.div
                initial={{
                  y: 20,
                  opacity: 0
                }}
                animate={{
                  y: 0,
                  opacity: 1
                }}
                transition={{
                  delay: 0.6
                }}
                className="absolute bottom-3 left-3 md:bottom-8 md:left-8 bg-white/95 px-3 py-2 md:p-6 rounded-lg shadow-lg max-w-[170px] sm:max-w-[260px] md:max-w-xs">

                <p className="text-[#C41E3A] font-extrabold text-xl md:text-4xl md:mb-1">
                  30+
                </p>
                <p className="text-gray-600 text-[11px] leading-snug md:text-sm font-medium">
                  <span className="sm:hidden">година искуства</span>
                  <span className="hidden sm:inline">Година искуства у производњи намјештаја врхунске квалитете</span>
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>);

}