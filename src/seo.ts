/**
 * Naslov i opis stranice za Google i za dijeljenje linkova.
 * Tekstovi su u src/data/site.json (seo.pages). Latinica je samo u naslovu
 * taba / Google rezultatu i u opisu za pretragu – na samoj stranici je ćirilica.
 *
 * Ista pravila koristi i scripts/seo.mjs pri buildu (za statične HTML fajlove).
 */
import site from './data/site.json';
import { categories, findProject } from './data/projects';
import { pathFor, type Route } from './router';

type PageKey = keyof typeof site.seo.pages;

export interface PageMeta {
  title: string;
  description: string;
  path: string;
}

const latinPart = (title: string) => title.split('|')[1]?.trim();

const shorten = (text: string, max = 160) =>
  text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;

export function metaFor(route: Route): PageMeta {
  const pages = site.seo.pages;
  if (route.page === 'home' || route.page === 'aboutus') {
    const meta = pages[route.page];
    return { ...meta, path: pathFor(route.page) };
  }

  const categoryMeta = pages[route.page as PageKey];
  const project = route.projectId ? findProject(route.page, route.projectId) : undefined;
  if (!project) {
    return { ...categoryMeta, path: pathFor(route.page) };
  }

  const latin = latinPart(categoryMeta.title);
  return {
    title: `${project.title} – ${site.seo.titleSuffix}${latin ? ` | ${latin}` : ''}`,
    // opis projekta skraćen, pa latinica na kraju (da je Google uvijek vidi)
    description: `${shorten(project.description ?? categories[route.page].description, latin ? 125 : 160)}${
      latin ? ` ${latin}.` : ''
    }`,
    path: pathFor(route.page, project.id)
  };
}

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Ažurira <head> pri promjeni stranice u pregledniku. */
export function applyMeta(route: Route) {
  const meta = metaFor(route);
  const url = `${site.siteUrl}${meta.path}`;
  document.title = meta.title;
  setMeta('meta[name="description"]', 'content', meta.description);
  setMeta('link[rel="canonical"]', 'href', url);
  setMeta('meta[property="og:title"]', 'content', meta.title);
  setMeta('meta[property="og:description"]', 'content', meta.description);
  setMeta('meta[property="og:url"]', 'content', url);
}
