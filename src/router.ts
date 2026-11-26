/**
 * Jednostavno rutiranje sa pravim adresama (History API), bez dodatnih paketa:
 *   /                      naslovna
 *   /o-nama                O nama
 *   /kuhinje               kategorija
 *   /kuhinje/01-kuhinja-…  projekat
 *   /#kontakt              sekcija na naslovnoj
 *
 * Netlify svaku nepoznatu adresu vraća na index.html (public/_redirects),
 * a za postojeće stranice build pravi i zasebne HTML fajlove (scripts/seo.mjs).
 */
import type { MouseEvent } from 'react';
import { CategoryId, isCategory } from './data/projects';

export type PageType = 'home' | 'aboutus' | CategoryId;

export interface Route {
  page: PageType;
  projectId?: string;
  /** Sekcija na naslovnoj (npr. "kontakt") na koju treba skrolovati. */
  anchor?: string;
}

const NAV_EVENT = 'loto:navigate';

export function parseLocation(pathname: string, hash: string): Route {
  const anchor = decodeURIComponent(hash.replace(/^#/, '')) || undefined;
  const [first, second] = decodeURIComponent(pathname).split('/').filter(Boolean);
  if (!first) return { page: 'home', anchor };
  if (first === 'o-nama') return { page: 'aboutus' };
  if (isCategory(first)) return { page: first, projectId: second };
  return { page: 'home' };
}

export function pathFor(page: PageType, projectId?: string) {
  if (page === 'home') return '/';
  if (page === 'aboutus') return '/o-nama';
  return projectId ? `/${page}/${encodeURIComponent(projectId)}` : `/${page}`;
}

/** Stari linkovi (#/kuhinje/...) koji su možda već podijeljeni → nove adrese. */
export function upgradeLegacyHash() {
  const { hash } = window.location;
  if (hash.startsWith('#/')) {
    window.history.replaceState(null, '', hash.slice(1) || '/');
  }
}

/** Promijeni adresu bez ponovnog učitavanja stranice. */
export function navigate(to: string) {
  const current = window.location.pathname + window.location.hash;
  if (to !== current) {
    window.history.pushState(null, '', to);
  }
  window.dispatchEvent(new Event(NAV_EVENT));
}

export function subscribe(listener: () => void) {
  window.addEventListener('popstate', listener);
  window.addEventListener(NAV_EVENT, listener);
  return () => {
    window.removeEventListener('popstate', listener);
    window.removeEventListener(NAV_EVENT, listener);
  };
}

/** Za <a href> linkove: obični klik ide kroz navigate(), Ctrl/⌘+klik otvara novi tab. */
export function handleLinkClick(e: MouseEvent<HTMLAnchorElement>, to: string) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  navigate(to);
}
