import React from 'react';
import { Section } from './ui/Section';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { pathFor } from '../router';
import { CategoryId, categories, categoryOrder, getHomeProjects, getProjectsByCategory } from '../data/projects';

interface GalleryProps {
  onOpenProject: (category: CategoryId, projectId: string) => void;
  onOpenCategory: (category: CategoryId) => void;
}

interface GalleryItem {
  src: string;
  category: string;
  title: string;
  href?: string;
  open?: () => void;
}

/**
 * Privremene slike — prikazuju se samo dok u folderu `projekti/` nema
 * dovoljno stvarnih projekata (do 6 kartica). Nestaju automatski čim se
 * dodaju pravi projekti.
 */
const placeholderImages: GalleryItem[] = [
{
  src: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&q=80&w=1000',
  category: 'Кухиња',
  title: 'Модерна бијела кухиња'
},
{
  src: 'https://images.unsplash.com/photo-1595515106969-1ce29566ff1c?auto=format&fit=crop&q=80&w=1000',
  category: 'Спаваћа соба',
  title: 'Уградбени ормар са огледалом'
},
{
  src: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1000',
  category: 'Купаоница',
  title: 'Купаонски блок по мјери'
},
{
  src: 'https://images.unsplash.com/photo-1484154218962-a1c002085d2f?auto=format&fit=crop&q=80&w=1000',
  category: 'Кухиња',
  title: 'Рустикална кухиња'
},
{
  src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&q=80&w=1000',
  category: 'Дневни боравак',
  title: 'ТВ регал и полица'
},
{
  src: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=1000',
  category: 'Спаваћа соба',
  title: 'Walk-in гардероба'
}];

const MAX_ITEMS = 6;

export function Gallery({ onOpenProject, onOpenCategory }: GalleryProps) {
  const categoryLinks = categoryOrder
    .map((id) => ({ id, count: getProjectsByCategory(id).length }))
    .filter((c) => c.count > 0);

  const realItems: GalleryItem[] = getHomeProjects(MAX_ITEMS).map((project) => ({
    src: project.cover.thumb,
    category: categories[project.category].title,
    title: project.title,
    href: pathFor(project.category, project.id),
    open: () => onOpenProject(project.category, project.id)
  }));
  const images = [...realItems, ...placeholderImages].slice(0, MAX_ITEMS);

  return (
    <Section id="galerija" background="white">
      <div className="flex flex-col md:flex-row justify-between items-end mb-6 md:mb-12 gap-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Наши недавни пројекти
          </h2>
          <p className="text-gray-600 text-base md:text-lg">
            Погледајте галерију наших радова. Сваки пројекат је прича за себе,
            дизајниран с пажњом и израђен с прецизношћу.
          </p>
        </div>
      </div>

      {/* Na telefonu: vodoravni karusel (prevlačenje), na većim ekranima mreža */}
      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
        {images.map((image, index) =>
        <motion.a
          key={`${image.title}-${index}`}
          href={image.href}
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          whileInView={{
            opacity: 1,
            scale: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: index * 0.1
          }}
          onClick={(e) => {
            if (!image.open) return;
            e.preventDefault();
            image.open();
          }}
          className="group relative block aspect-[4/3] w-[80%] shrink-0 snap-start overflow-hidden rounded-xl cursor-pointer sm:w-[60%] md:w-auto">

            <img
            src={image.src}
            alt={image.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 md:p-6">
              <span className="text-[#F5E6D3] text-xs md:text-sm font-semibold mb-1">
                {image.category}
              </span>
              <h3 className="text-white text-base md:text-xl font-bold leading-snug">{image.title}</h3>
            </div>
          </motion.a>
        )}
      </div>

      <p className="mt-3 text-xs font-medium text-gray-400 md:hidden">← Превуците за још пројеката →</p>

      {categoryLinks.length > 0 &&
      <div className="mt-6 flex flex-col gap-3 border-t border-gray-200 pt-6 md:mt-10 md:gap-4 md:pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-sm font-semibold text-gray-900 md:text-base">Погледајте све пројекте по категоријама:</p>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {categoryLinks.map(({ id, count }) =>
          <a
            key={id}
            href={pathFor(id)}
            onClick={(e) => {
              e.preventDefault();
              onOpenCategory(id);
            }}
            className="group inline-flex items-center gap-2 rounded-full border border-gray-300 px-3 py-2 text-[13px] md:px-4 md:text-sm font-semibold text-gray-800 transition-colors hover:border-[#C41E3A] hover:bg-[#C41E3A] hover:text-white">
                {categories[id].title}
                <span className="text-gray-400 group-hover:text-white/80">{count}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
          )}
          </div>
        </div>
      }
    </Section>);

}
