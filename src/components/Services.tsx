import React from 'react';
import { Section } from './ui/Section';
import { CookingPot, Ruler, ArrowRight, BedDouble, Bath, Lamp, Columns3, LampDesk,  } from 'lucide-react';
import { motion } from 'framer-motion';
import { CategoryId, categoryOrder, getCategoryCover, getProjectsByCategory } from '../data/projects';

// Kategorije bez ijednog projekta se ne prikazuju (pojaviće se same kad se dodaju slike)
const isVisible = (category: CategoryId) => getProjectsByCategory(category).length > 0;
const visibleCount = categoryOrder.filter(isVisible).length;
interface ServicesProps {
  onNavigate: (page: CategoryId) => void;
}
export function Services({ onNavigate }: ServicesProps) {
  return (
    <Section id="usluge" background="white">
      <div className="text-center max-w-3xl mx-auto mb-8 md:mb-16">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
          Намјештај по мјери за сваки простор
        </h2>
        <p className="text-gray-600 text-base md:text-lg">
          Једноставно или сложено, економично или премиум — прилагођавамо се
          вашим потребама и стварамо намјештај који савршено одговара вашем
          простору.
        </p>
      </div>

      <div className={`grid grid-cols-2 gap-x-4 gap-y-6 md:gap-8 ${visibleCount === 4 ? 'md:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3'}`}>
        {/* Кухиње по мјери */}
        <motion.a
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: 0
          }}
          href="/kuhinje"
          className="group block cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('kuhinje');
          }}>

          <div className="relative h-36 sm:h-48 md:h-64 mb-3 md:mb-6 overflow-hidden rounded-xl">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
            <img
              src={getCategoryCover('kuhinje')}
              alt="Кухиње по мјери – Бањалука"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />

            <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-white/90 backdrop-blur-sm p-2 md:p-3 rounded-lg z-20">
              <CookingPot className="w-4 h-4 md:w-6 md:h-6 text-[#C41E3A]" />
            </div>
          </div>
          <h3 className="text-base md:text-xl font-bold text-gray-900 mb-1 md:mb-3 group-hover:text-[#C41E3A] transition-colors">
            Кухиње
          </h3>
          <p className="hidden md:block text-gray-600 mb-4 leading-relaxed">
            Кухиње прилагођене вашем простору, потребама и стилу. Радимо са материјалима и опремом по вашем избору.
          </p>
          <div className="flex items-center text-[#C41E3A] font-semibold text-xs md:text-sm group-hover:translate-x-1 transition-transform">
            Погледајте пројекте <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </motion.a>

        {/* Дневне собе */}
        <motion.a
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: 0.1
          }}
          href="/dnevne-sobe"
          className="group block cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('dnevne-sobe');
          }}>

          <div className="relative h-36 sm:h-48 md:h-64 mb-3 md:mb-6 overflow-hidden rounded-xl">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
            <img
              src={getCategoryCover('dnevne-sobe')}
              alt="Дневне собе и ТВ зидови по мјери – Бањалука"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />

            <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-white/90 backdrop-blur-sm p-2 md:p-3 rounded-lg z-20">
              <Lamp className="w-4 h-4 md:w-6 md:h-6 text-[#C41E3A]" />
            </div>
          </div>
          <h3 className="text-base md:text-xl font-bold text-gray-900 mb-1 md:mb-3 group-hover:text-[#C41E3A] transition-colors">
            Дневне собе
          </h3>
          <p className="hidden md:block text-gray-600 mb-4 leading-relaxed">
Комоде, ТВ зидови, полице и намјештај за функционалан и уређен дневни боравак.
          </p>
          <div className="flex items-center text-[#C41E3A] font-semibold text-xs md:text-sm group-hover:translate-x-1 transition-transform">
            Погледајте пројекте <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </motion.a>

        {/* Плакари и ходници */}
        <motion.a
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: 0.2
          }}
          href="/plakari-hodnici"
          className="group block cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('plakari-hodnici');
          }}>

          <div className="relative h-36 sm:h-48 md:h-64 mb-3 md:mb-6 overflow-hidden rounded-xl">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
            <img
              src={getCategoryCover('plakari-hodnici')}
              alt="Плакари и ходници по мјери – Бањалука"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />

            <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-white/90 backdrop-blur-sm p-2 md:p-3 rounded-lg z-20">
              <Columns3 className="w-4 h-4 md:w-6 md:h-6 text-[#C41E3A]" />
            </div>
          </div>
          <h3 className="text-base md:text-xl font-bold text-gray-900 mb-1 md:mb-3 group-hover:text-[#C41E3A] transition-colors">
            Плакари и ходници
          </h3>
          <p className="hidden md:block text-gray-600 mb-4 leading-relaxed">
Клизни плакари, ходници и организација простора по мјери. Максимално искориштен сваки центиметар.
          </p>
          <div className="flex items-center text-[#C41E3A] font-semibold text-xs md:text-sm group-hover:translate-x-1 transition-transform">
            Погледајте пројекте <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </motion.a>

        {isVisible('kupatila') && (<>
        {/* Купатила */}
        <motion.a
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: 0.2
          }}
          href="/kupatila"
          className="group block cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('kupatila');
          }}>

          <div className="relative h-36 sm:h-48 md:h-64 mb-3 md:mb-6 overflow-hidden rounded-xl">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
            <img
              src={getCategoryCover('kupatila')}
              alt="Купатила по мјери – Бањалука"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />

            <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-white/90 backdrop-blur-sm p-2 md:p-3 rounded-lg z-20">
              <Bath className="w-4 h-4 md:w-6 md:h-6 text-[#C41E3A]" />
            </div>
          </div>
          <h3 className="text-base md:text-xl font-bold text-gray-900 mb-1 md:mb-3 group-hover:text-[#C41E3A] transition-colors">
          Купатила
          </h3>
          <p className="hidden md:block text-gray-600 mb-4 leading-relaxed">
            Купатилски намјештај израђен по мјери и прилагођен вашем простору и стилу.
          </p>
          <div className="flex items-center text-[#C41E3A] font-semibold text-xs md:text-sm group-hover:translate-x-1 transition-transform">
            Погледајте пројекте <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </motion.a>
        </>)}

        {/* Спаваће собе */}
        <motion.a
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: 0.2
          }}
          href="/spavace-sobe"
          className="group block cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('spavace-sobe');
          }}>

          <div className="relative h-36 sm:h-48 md:h-64 mb-3 md:mb-6 overflow-hidden rounded-xl">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
            <img
              src={getCategoryCover('spavace-sobe')}
              alt="Спаваће собе и ормари по мјери – Бањалука"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />

            <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-white/90 backdrop-blur-sm p-2 md:p-3 rounded-lg z-20">
              <BedDouble className="w-4 h-4 md:w-6 md:h-6 text-[#C41E3A]" />
            </div>
          </div>
          <h3 className="text-base md:text-xl font-bold text-gray-900 mb-1 md:mb-3 group-hover:text-[#C41E3A] transition-colors">
          Спаваће собе
          </h3>
          <p className="hidden md:block text-gray-600 mb-4 leading-relaxed">
           Ормари, комоде и остали намјештај за удобно и практично уређење спаваће собе.
          </p>
          <div className="flex items-center text-[#C41E3A] font-semibold text-xs md:text-sm group-hover:translate-x-1 transition-transform">
            Погледајте пројекте <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </motion.a>

        {isVisible('poslovni-prostori') && (<>
        {/* Пословни простори */}
          <motion.a
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: 0.2
          }}
          href="/poslovni-prostori"
          className="group block cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('poslovni-prostori');
          }}>

          <div className="relative h-36 sm:h-48 md:h-64 mb-3 md:mb-6 overflow-hidden rounded-xl">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10" />
            <img
              src={getCategoryCover('poslovni-prostori')}
              alt="Намјештај за пословне просторе – Бањалука"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />

            <div className="absolute top-2 left-2 md:top-4 md:left-4 bg-white/90 backdrop-blur-sm p-2 md:p-3 rounded-lg z-20">
              <LampDesk className="w-4 h-4 md:w-6 md:h-6 text-[#C41E3A]" />
            </div>
          </div>
          <h3 className="text-base md:text-xl font-bold text-gray-900 mb-1 md:mb-3 group-hover:text-[#C41E3A] transition-colors">
          Пословни простори
          </h3>
          <p className="hidden md:block text-gray-600 mb-4 leading-relaxed">
            Намјештај за канцеларије, локале и друге пословне просторе, прилагођен намјени и простору.
          </p>
          <div className="flex items-center text-[#C41E3A] font-semibold text-xs md:text-sm group-hover:translate-x-1 transition-transform">
            Погледајте пројекте <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </motion.a>
        </>)}

        
      </div>
    </Section>);

}