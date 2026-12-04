// Statischer Build: node build.mjs  →  ./dist
// Keine Abhängigkeiten. Daten (src/data) + Templates (src/templates) → HTML.
import { mkdir, rm, cp, writeFile, readdir, readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import { site, legacyRedirects } from './src/data/site.mjs';
import { menu } from './src/data/menu.mjs';
import { drinks } from './src/data/drinks.mjs';
import { images } from './src/data/images.mjs';
import { page } from './src/templates/layout.mjs';
import { homePage } from './src/templates/pages/home.mjs';
import { menuPage, categoryPage, catUrl } from './src/templates/pages/menu.mjs';
import { specialPage } from './src/templates/pages/special.mjs';
import { drinksPage } from './src/templates/pages/drinks.mjs';
import { contactPage, careerPage } from './src/templates/pages/contact.mjs';
import { impressumPage, datenschutzPage, notFoundPage, missingLegal } from './src/templates/pages/legal.mjs';
import { publishedCategories } from './src/templates/menu-helpers.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DIST = join(ROOT, 'dist');
const warn = (m) => console.warn(`  ⚠  ${m}`);
const errors = [];

// ── Restaurant-Strukturdaten (Local SEO) ───────────────────────────────────
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const restaurantLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  '@id': `${site.url}/#restaurant`,
  name: site.fullName,
  url: `${site.url}/`,
  image: `${site.url}/assets/img/phodacbiet.webp`,
  telephone: site.phone.intl.replace(/\s/g, ''),
  servesCuisine: ['Vietnamesisch', 'Asian Fusion', 'Streetfood'],
  acceptsReservations: true,
  hasMenu: `${site.url}/speisekarte/`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.street,
    postalCode: site.address.zip,
    addressLocality: site.address.city,
    addressRegion: 'Hamburg',
    addressCountry: site.address.country,
  },
  openingHoursSpecification: site.hours.map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.days.map((d) => `https://schema.org/${DAYS[d]}`),
    opens: h.open,
    closes: h.close,
  })),
  sameAs: site.social.map((s) => s.href),
};

// ── Seiten ──────────────────────────────────────────────────────────────────
const pages = [
  { out: 'index.html', def: { ...homePage(), jsonld: [restaurantLd] } },
  { out: 'specials/index.html', def: specialPage() },
  { out: 'getraenke/index.html', def: drinksPage() },
  { out: 'speisekarte/index.html', def: menuPage() },
  ...publishedCategories().map((c) => ({ out: `${catUrl(c.id).slice(1)}index.html`, def: categoryPage(c) })),
  { out: 'kontakt/index.html', def: { ...contactPage(), jsonld: [restaurantLd] } },
  { out: 'karriere-jobs/index.html', def: careerPage() },
  { out: 'impressum/index.html', def: impressumPage() },
  { out: 'datenschutz/index.html', def: datenschutzPage() },
  { out: '404.html', def: notFoundPage() },
];

const redirectHtml = (to) => `<!doctype html>
<html lang="de"><head><meta charset="utf-8">
<title>Weiterleitung – Viet Roots</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${site.url}${to.split('#')[0]}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)})</script>
</head><body><p>Weiter zu <a href="${to}">${to}</a></p></body></html>
`;


// ── Prüfungen ───────────────────────────────────────────────────────────────
function validate() {
  for (const [k, im] of Object.entries(images)) {
    if (!existsSync(join(ROOT, 'images', im.file))) errors.push(`Bild fehlt: images/${im.file} (${k})`);
  }
  const nos = new Set();
  for (const c of menu) {
    if (c.cover && !images[c.cover]) errors.push(`Unbekanntes Cover „${c.cover}“ in ${c.id}`);
    for (const it of c.items) {
      if (it.image && !images[it.image]) errors.push(`Unbekanntes Bild „${it.image}“ bei ${it.no} ${it.name}`);
      if (it.no) {
        if (nos.has(it.no)) errors.push(`Doppelte Nummer ${it.no}`);
        nos.add(it.no);
      }
      if (it.price == null && !it.options?.some((o) => o.price != null)) warn(`Kein Preis: ${it.name} (wird ohne Preis angezeigt)`);
      if (!it.image) warn(`Kein Foto: ${it.no ?? '–'} ${it.name}`);
    }
  }
  for (const g of drinks) {
    if (g.cover && !images[g.cover]) errors.push(`Unbekanntes Cover „${g.cover}“ bei Getränken ${g.id}`);
    for (const d of g.items || []) if (d.image && !images[d.image]) errors.push(`Unbekanntes Bild „${d.image}“ bei ${d.name}`);
  }
  const mt = menu.find((c) => c.id === 'mittagstisch');
  if (mt && (mt.published === false || !mt.items.length)) warn('Mittagstisch ist verborgen (keine offiziellen Daten).');
  site.order.filter((o) => o.active === false).forEach((o) => warn(`Bestell-Plattform deaktiviert: ${o.name} (Link prüfen)`));
  const ml = missingLegal();
  if (ml.length) warn(`Impressum unvollständig – bitte in src/data/site.mjs ergänzen: ${ml.join(', ')}`);
}

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

async function checkOutput() {
  const html = (await walk(DIST)).filter((f) => f.endsWith('.html'));
  const internal = new Set();
  const anchors = []; // [Datei, Zielseite, Anker]
  const target = (p) => (p.endsWith('/') ? join(DIST, p, 'index.html') : join(DIST, p));
  for (const f of html) {
    const s = await readFile(f, 'utf8');
    if (/22[:.]30/.test(s)) errors.push(`Alte Öffnungszeit 22:30 gefunden in ${f}`);
    if (/href="(#|javascript:)?"/.test(s)) errors.push(`Leerer Link in ${f}`);
    for (const m of s.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) internal.add(m[1]);
    // Anker-Prüfung: interne Links mit #… müssen auf ein vorhandenes id zeigen
    for (const m of s.matchAll(/href="(\/[^"#?]*)?#([^"]+)"/g)) anchors.push([f, m[1] ? target(m[1]) : f, m[2]]);
  }
  for (const p of internal) {
    if (!existsSync(target(p))) errors.push(`Defekter interner Link: ${p}`);
  }
  const cache = new Map();
  for (const [f, t, id] of anchors) {
    if (!existsSync(t)) continue;
    if (!cache.has(t)) cache.set(t, await readFile(t, 'utf8'));
    if (!cache.get(t).includes(`id="${id}"`)) errors.push(`Anker #${id} fehlt in ${t} (verlinkt in ${f})`);
  }
  return html.length;
}

// ── Build ───────────────────────────────────────────────────────────────────
async function build() {
  console.log('Viet Roots – Build');
  validate();

  await rm(DIST, { recursive: true, force: true });
  await mkdir(join(DIST, 'assets/img'), { recursive: true });
  await cp(join(ROOT, 'src/assets/css'), join(DIST, 'assets/css'), { recursive: true });
  await cp(join(ROOT, 'src/assets/js'), join(DIST, 'assets/js'), { recursive: true });
  await cp(join(ROOT, 'src/assets/fonts'), join(DIST, 'assets/fonts'), { recursive: true });
  await cp(join(ROOT, 'src/assets/files'), join(DIST, 'assets/files'), { recursive: true });
  for (const im of Object.values(images)) await cp(join(ROOT, 'images', im.file), join(DIST, 'assets/img', im.file));

  for (const p of pages) {
    const file = join(DIST, p.out);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, page(p.def));
  }

  // Windows/macOS unterscheiden keine Groß-/Kleinschreibung: eine Weiterleitung
  // darf nie dieselbe Ordner-Kette wie eine echte Seite haben (sonst wird sie überschrieben).
  const pageDirs = new Set(pages.map((p) => dirname(p.out).toLowerCase()));
  for (const from of Object.keys(legacyRedirects)) {
    if (pageDirs.has(from.toLowerCase())) errors.push(`Weiterleitung „/${from}“ kollidiert (Groß-/Kleinschreibung) mit einer Seite`);
  }

  for (const [from, to] of Object.entries(legacyRedirects)) {
    const file = join(DIST, from, 'index.html');
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, redirectHtml(to));
  }

  const today = new Date().toISOString().slice(0, 10);
  const urls = pages.filter((p) => !p.def.noindex).map((p) => p.def.path);
  await writeFile(
    join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
      .map((u) => `  <url><loc>${site.url}${u}</loc><lastmod>${today}</lastmod></url>`)
      .join('\n')}\n</urlset>\n`,
  );
  await writeFile(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

  const n = await checkOutput();
  let bytes = 0;
  for (const f of await walk(DIST)) bytes += (await stat(f)).size;

  if (errors.length) {
    console.error('\n✗ Fehler:');
    errors.forEach((e) => console.error(`  - ${e}`));
    process.exit(1);
  }
  console.log(`\n✓ ${n} HTML-Dateien, ${(bytes / 1024).toFixed(0)} KB → dist/`);
}

build().catch((e) => {
  console.error(e);
  process.exit(1);
});
