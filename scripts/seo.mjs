/**
 * Pokreće se poslije `vite build` (vidi package.json → "build").
 *
 * Za svaku stranicu sajta pravi zaseban HTML (dist/kuhinje/index.html, ...)
 * sa tačnim naslovom, opisom i slikom za Google i za dijeljenje linka
 * (Viber, Facebook i sl. ne pokreću JavaScript, pa im ovo treba), dodaje
 * podatke o firmi za Google (schema.org) i pravi sitemap.xml i robots.txt.
 *
 * Sadržaj stranica i dalje iscrtava React – ovdje se mijenja samo <head>.
 * Podaci: src/data/site.json i projekti/<kategorija>/<projekat>/projekat.json
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const site = JSON.parse(fs.readFileSync(path.join(root, 'src/data/site.json'), 'utf8'));
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const siteUrl = (process.env.SITE_URL || site.siteUrl).replace(/\/$/, '');

const CATEGORY_ORDER = ['kuhinje', 'dnevne-sobe', 'plakari-hodnici', 'kupatila', 'spavace-sobe', 'poslovni-prostori'];
const CATEGORY_NAMES = {
  kuhinje: 'Кухиње по мјери',
  'dnevne-sobe': 'Дневне собе',
  'plakari-hodnici': 'Плакари и ходници',
  kupatila: 'Купатила',
  'spavace-sobe': 'Спаваће собе',
  'poslovni-prostori': 'Пословни простори'
};
const IMAGE_RE = /\.(jpe?g|png|webp)$/i;

// ---------- projekti (ista pravila kao src/data/projects.ts) ----------
const naturalCompare = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
const titleFromFolder = (folder) => {
  const name = folder.replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ').trim();
  return name ? name.charAt(0).toUpperCase() + name.slice(1) : folder;
};

function readProjects(category) {
  const dir = path.join(root, 'projekti', category);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .filter((folder) => fs.readdirSync(path.join(dir, folder)).some((f) => IMAGE_RE.test(f)))
    .sort(naturalCompare)
    .map((folder) => {
      const metaPath = path.join(dir, folder, 'projekat.json');
      const meta = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, 'utf8')) : {};
      return {
        id: folder,
        title: (meta.naslov || '').trim() || titleFromFolder(folder),
        description: (meta.opis || '').trim() || undefined
      };
    });
}

// ---------- pomoćne ----------
const escapeHtml = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const latinPart = (title) => title.split('|')[1]?.trim();
const shorten = (text, max = 160) =>
  text.length <= max ? text : `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
const absolute = (p) => `${siteUrl}${p}`;

function setTag(html, regex, replacement) {
  if (!regex.test(html)) throw new Error(`seo.mjs: u index.html nije pronađen tag ${regex}`);
  return html.replace(regex, replacement);
}

// ---------- podaci o firmi za Google ----------
const business = {
  '@context': 'https://schema.org',
  '@type': 'FurnitureStore',
  '@id': `${siteUrl}/#firma`,
  name: site.name,
  alternateName: site.alternateNames,
  legalName: site.legalName,
  description: site.seo.pages.home.description,
  url: `${siteUrl}/`,
  logo: absolute('/logo_jocin.svg'),
  image: absolute(site.seo.ogImage),
  telephone: site.contact.phoneTel,
  // e-mail ide u Google podatke tek kad je potvrđen (site.json → contact.emailConfirmed)
  ...(site.contact.emailConfirmed ? { email: site.contact.email } : {}),
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    postalCode: site.address.postalCode,
    addressCountry: site.address.countryCode
  },
  geo: { '@type': 'GeoCoordinates', latitude: site.address.lat, longitude: site.address.lng },
  hasMap: site.address.googleMapsUrl,
  areaServed: [
    { '@type': 'City', name: 'Бањалука' },
    { '@type': 'City', name: 'Banja Luka' }
  ],
  openingHoursSpecification: site.hours
    .filter((h) => h.dayCodes.length && h.opens)
    .map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.dayCodes, opens: h.opens, closes: h.closes })),
  sameAs: [site.social.facebook, site.social.instagram].filter(Boolean),
  knowsAbout: ['кухиње по мјери', 'намјештај по мјери', 'kuhinje po mjeri', 'namještaj po mjeri', 'plakari po mjeri', 'enterijeri']
};

const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, name: item.name, item: absolute(item.path) }))
});

// ---------- stranice ----------
const pages = [];
const home = { name: 'Почетна', path: '/' };
pages.push({ path: '/', ...site.seo.pages.home, priority: '1.0', schema: [business] });
pages.push({
  path: '/o-nama',
  ...site.seo.pages.aboutus,
  priority: '0.7',
  schema: [business, breadcrumb([home, { name: 'О нама', path: '/o-nama' }])]
});

for (const category of CATEGORY_ORDER) {
  const projects = readProjects(category);
  const catMeta = site.seo.pages[category];
  const catCrumb = { name: CATEGORY_NAMES[category], path: `/${category}` };
  // Kategorija bez projekata se ne prikazuje na sajtu, pa ne ide ni u sitemap
  const listed = projects.length > 0;
  pages.push({
    path: catCrumb.path,
    ...catMeta,
    priority: '0.9',
    listed,
    schema: [business, breadcrumb([home, catCrumb])]
  });

  const latin = latinPart(catMeta.title);
  for (const project of projects) {
    const projectPath = `/${category}/${encodeURIComponent(project.id)}`;
    pages.push({
      path: projectPath,
      title: `${project.title} – ${site.seo.titleSuffix}${latin ? ` | ${latin}` : ''}`,
      // opis projekta skraćen, pa latinica na kraju (da je Google uvijek vidi)
      description: `${shorten(project.description ?? catMeta.description, latin ? 125 : 160)}${latin ? ` ${latin}.` : ''}`,
      priority: '0.6',
      schema: [business, breadcrumb([home, catCrumb, { name: project.title, path: projectPath }])]
    });
  }
}

// ---------- pisanje fajlova ----------
for (const page of pages) {
  const url = absolute(page.path === '/' ? '/' : page.path);
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  let html = template;
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${description}" />`);
  html = setTag(html, /<meta name="keywords" content="[^"]*"\s*\/?>/, `<meta name="keywords" content="${escapeHtml(site.seo.keywords)}" />`);
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
  html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${title}" />`);
  html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${description}" />`);
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`);
  html = setTag(html, /<meta property="og:image" content="[^"]*"\s*\/?>/, `<meta property="og:image" content="${absolute(site.seo.ogImage)}" />`);
  const jsonLd = page.schema
    .map((data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`)
    .join('\n    ');
  html = html.replace('</head>', `    ${jsonLd}\n  </head>`);

  const outFile = page.path === '/' ? path.join(dist, 'index.html') : path.join(dist, decodeURIComponent(page.path), 'index.html');
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .filter((p) => p.listed !== false)
  .map((p) => `  <url><loc>${absolute(p.path)}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`)
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${absolute('/sitemap.xml')}\n`);

console.log(`seo.mjs: ${pages.length} stranica, sitemap sa ${pages.filter((p) => p.listed !== false).length} adresa (${siteUrl})`);
