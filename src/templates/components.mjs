// Wiederverwendbare UI-Bausteine (reine Funktionen → HTML-Strings).
import { images } from '../data/images.mjs';
import { site, activeOrder } from '../data/site.mjs';
import { legend } from '../data/menu.mjs';
import { lunchDrink } from '../data/pages.mjs';

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ESC[c]);

/** 6.5 → „6,50 €“ */
export const price = (n) => (n == null ? '' : `${n.toFixed(2).replace('.', ',')}&nbsp;€`);

// ── Icons ────────────────────────────────────────────────────────────────
const ICONS = {
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  prev: '<path d="m15 5-7 7 7 7"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  bag: '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/>',
  facebook: '<path d="M13.6 21v-7.3h2.5l.4-2.9h-2.9V9c0-.8.2-1.4 1.4-1.4h1.6V5.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.2H8v2.9h2.5V21z" fill="currentColor" stroke="none"/>',
  leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19 13 11"/>',
  chili: '<path d="M14.5 6.5c2.8.3 4.8 2.6 4.2 5.8-1 5-6.6 8.9-13.4 9.2-1.6.1-1.8-1.4-.4-1.9 4.6-1.8 6.6-5.6 7.3-10.3.3-1.8 1-2.9 2.3-2.8z"/><path d="M14.5 6.5c0-1.6.8-2.8 2.2-3.3"/>',
  thermo: '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  star: '<path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" fill="currentColor" stroke="none"/>',
  check: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="m8 12 3 3 5-6"/>',
};

export const icon = (name, cls = '') =>
  `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name]}</svg>`;

// ── Marke ────────────────────────────────────────────────────────────────
// Offizielles Logo: ovales Emblem (schwarz/gold) – Nón lá, „Viet Roots · Asia Cuisine“,
// Wurzeln. Quelle: og:image der bisherigen Website, außen freigestellt.
// variant: 'circle-sm' (Header) · 'circle' (groß, Footer)
// Ältere Varianten aus der PDF-Karte (ohne Kreis): 'brown-sm' · 'brown' · 'cream'
const LOGO = { 'circle-sm': [223, 240], circle: [801, 863], 'brown-sm': [177, 150], brown: [320, 360], cream: [320, 360] };
export const badge = (cls = '', variant = 'circle-sm', alt = '') =>
  `<img class="badge ${cls}" src="/assets/img/logo-${variant}.webp" width="${LOGO[variant][0]}" height="${LOGO[variant][1]}" alt="${esc(alt)}" decoding="async">`;

// Wurzel-Ornament (Trenner zwischen Abschnitten)
export const roots = (cls = '') => `
<svg class="roots ${cls}" viewBox="0 0 240 60" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-linecap="round">
  <path d="M120 0v20c0 10-6 15-16 20s-20 10-26 18M120 20c0 10 6 15 16 20s20 10 26 18" stroke-width="1.8"/>
  <path d="M120 16c0 16-1 28-3 42M120 16c0 16 1 28 3 42" stroke-width="1.4"/>
  <path d="M104 40c-12 1-26-1-40-9M136 40c12 1 26-1 40-9M64 31c-12-4-26-3-40 3M176 31c12-4 26-3 40 3" stroke-width="1.1"/>
  <path d="M8 34h28M204 34h28" stroke-width=".8"/>
</svg>`;

// Wurzeln aus dem Logo als großer Seitenhintergrund (Startseite, wie bisher)
export const rootsBackdrop = () => `
<div class="backdrop" aria-hidden="true">
  <img src="/assets/img/logo-roots.webp" width="815" height="397" alt="" loading="lazy" decoding="async">
  <img src="/assets/img/logo-roots.webp" width="815" height="397" alt="" loading="lazy" decoding="async">
</div>`;

// Plattform-Symbole (eigene, vereinfachte Zeichen in den Markenfarben)
const PLATFORM_ICON = {
  lieferando: '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path d="M16 5 4 15h3v12h18V15h3L16 5Z" fill="#fff"/><path d="M13 16v5m-1.5-5v2.4a1.5 1.5 0 0 0 3 0V16M13 21v4M19 16c-1.4 0-2 1.6-2 3.4 0 1.1.6 1.6 1.3 1.8V25h1.4V16Z" fill="none" stroke="#ff8000" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  ubereats: '<span class="pi-text">Uber<br>Eats</span>',
  wolt: '<span class="pi-text pi-text--wolt">Wolt</span>',
};
export const platformIcon = (id) => PLATFORM_ICON[id] || '';

// ── Bilder ───────────────────────────────────────────────────────────────
/** Bild aus dem Register (mit width/height gegen Layout-Shift). */
export const img = (key, alt, { cls = '', eager = false } = {}) => {
  const im = images[key];
  if (!im) return '';
  const pos = im.pos ? ` style="object-position:${im.pos}"` : '';
  return `<img class="${cls}" src="/assets/img/${im.file}" width="${im.w}" height="${im.h}" alt="${esc(alt)}"${pos} ${
    eager ? 'fetchpriority="high"' : 'loading="lazy"'
  } decoding="async">`;
};

// ── Speisekarten-Details ─────────────────────────────────────────────────
export const allergens = (codes) =>
  codes
    ? `<sup class="allerg" title="${esc(
        codes
          .split(',')
          .map((c) => `${c}: ${legend.allergens[c] || legend.additives[c] || ''}`)
          .join(' · '),
      )}">${esc(codes)}</sup>`
    : '';

const FLAG_ICON = { spicy: 'chili', veg: 'leaf', lukewarm: 'thermo', new: 'spark' };
export const flag = (f) =>
  `<span class="tag tag--${f}">${icon(FLAG_ICON[f])}${esc(legend.flags[f])}</span>`;

export const vegLeaf = () =>
  `<span class="veg-leaf" title="vegetarisch">${icon('leaf')}<span class="sr-only">vegetarisch</span></span>`;

// ── Öffnungszeiten (einzige Quelle → überall identisch) ─────────────────
export const hoursText = (h = site.hours[0]) => `${h.open} – ${h.close} Uhr`;
export const hoursLines = (sep = '<br>') =>
  site.hours.map((h) => `${esc(h.label.replace(' – ', ' bis '))}${sep}<time>${h.open}</time> – <time>${h.close}</time> Uhr`).join('<br>');

export const addressLine = () => `${esc(site.address.street)}, ${esc(site.address.zip)} ${esc(site.address.city)}`;

// ── Buttons ──────────────────────────────────────────────────────────────
export const btn = (href, label, { variant = 'gold', attrs = '', external = false } = {}) =>
  `<a class="btn btn--${variant}" href="${esc(href)}"${external ? ' target="_blank" rel="noopener"' : ''}${attrs ? ` ${attrs}` : ''}>${label}</a>`;

/** Öffnet den Bestell-Dialog; ohne JS springt der Link zur Bestellauswahl. */
export const orderBtn = (label = 'Online bestellen', variant = 'gold') =>
  `<a class="btn btn--${variant}" href="/kontakt/#abholen" data-order-open>${label}</a>`;

/** Runde Plattform-Buttons (Uber Eats, Wolt, Lieferando) – nur aktive */
export const platformBadges = (cls = '') => `
<ul class="platforms ${cls}" role="list">
  ${activeOrder()
    .map(
      (o) => `<li><a class="platform platform--${o.id}" href="${esc(o.href)}" target="_blank" rel="noopener" style="--c:${o.color}" aria-label="Bei ${esc(o.name)} bestellen" title="${esc(o.name)}">${platformIcon(o.id)}</a></li>`,
    )
    .join('')}
</ul>`;

/** Auswahl aller Bestellwege (Dialog + Kontaktseite) */
export const orderOptions = (cls = '') => `
<ul class="order-list ${cls}" role="list">
  ${activeOrder()
    .map(
      (o) => `<li><a class="order-opt" href="${esc(o.href)}" target="_blank" rel="noopener" style="--c:${o.color}">
        <span class="order-opt__dot platform platform--${o.id}" aria-hidden="true">${platformIcon(o.id)}</span>
        <span class="order-opt__name">${esc(o.name)}</span>
        <span class="order-opt__note">${esc(o.note)}</span>
        ${icon('arrowUpRight', 'order-opt__ic')}
      </a></li>`,
    )
    .join('')}
  <li><a class="order-opt" href="${site.phone.href}" style="--c:var(--gold)">
    <span class="order-opt__dot platform" aria-hidden="true">${icon('phone')}</span>
    <span class="order-opt__name">Telefonisch</span>
    <span class="order-opt__note">Abholung · ${esc(site.phone.display)}</span>
    ${icon('phone', 'order-opt__ic')}
  </a></li>
</ul>`;

// ── Überschriften ────────────────────────────────────────────────────────
/** Titel mit goldenen Linien-Ornamenten links/rechts */
export const ornHead = ({ title, sub, id, tag = 'h2' }) => `
<header class="orn-head reveal">
  <div class="orn-head__row"><span class="orn" aria-hidden="true"></span><${tag} class="orn-head__title"${id ? ` id="${id}"` : ''}>${title}</${tag}><span class="orn" aria-hidden="true"></span></div>
  ${sub ? `<p class="orn-head__sub">${esc(sub)}</p>` : ''}
</header>`;

/** Ovales Kopfbild mit großem Titel (Unterseiten) */
// Schmale (quadratische/hohe) Bilder: volle Höhe zeigen, Seiten weich in eine unscharfe Kopie auslaufen lassen.
const OVAL_RATIO = 707 / 520;
export const ovalHero = ({ title, lead, image, alt, drinkNote = true }) => {
  const im = images[image];
  const narrow = im && im.w / im.h < OVAL_RATIO;
  return `
<section class="oval-hero">
  <div class="oval-hero__oval${image ? '' : ' oval-hero__oval--plain'}${narrow ? ' is-narrow' : ''}">
    ${narrow ? `<span class="oval-hero__fill" style="background-image:url(/assets/img/${im.file})" aria-hidden="true"></span>` : ''}
    ${image ? img(image, alt || title, { eager: true, cls: 'oval-hero__img' }) : ''}
    <div class="oval-hero__text">
      <h1 class="oval-hero__title">${esc(title)}</h1>
      ${lead ? `<p class="oval-hero__lead">${esc(lead)}</p>` : ''}
    </div>
  </div>
  ${drinkNote ? `<p class="lunch-drink">${lunchDrink.map(esc).join('<br>')}</p>` : ''}
</section>`;
};
