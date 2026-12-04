// Seitengerüst: <head>, Header (wie bisher: Logo + HOME · SPECIAL · GETRÄNKE ·
// MENÜKARTEN · KONTAKT · KARRIERE/JOBS), Footer, Bestell-Dialog.
import { site, nav, activeOrder } from '../data/site.mjs';
import { esc, icon, badge, orderOptions, addressLine, platformIcon, orderBtn, hoursLines } from './components.mjs';
import { publishedCategories } from './menu-helpers.mjs';


const head = ({ title, description, path, jsonld = [], noindex = false, ogImage = 'phodacbiet.webp' }) => `
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${site.url}${path}">
${noindex ? '<meta name="robots" content="noindex, follow">' : ''}
<meta name="theme-color" content="#e6c590">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="restaurant">
<meta property="og:site_name" content="${esc(site.fullName)}">
<meta property="og:locale" content="${site.locale}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${site.url}${path}">
<meta property="og:image" content="${site.url}/assets/img/${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="DE-HH">
<meta name="geo.placename" content="Hamburg">
<link rel="icon" href="/assets/img/favicon.webp" type="image/webp">
<link rel="apple-touch-icon" href="/assets/img/favicon.webp">
<link rel="preload" href="/assets/fonts/philosopher-700-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/poppins-400-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/fonts.css">
<link rel="stylesheet" href="/assets/css/main.css">
<script>document.documentElement.classList.add('js')</script>
<script src="/assets/js/main.js" defer></script>
${jsonld.map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n')}`;

const current = (href, path) => (href === '/' ? path === '/' : path.startsWith(href));

const subMenu = () => publishedCategories()
  .map((c) => `<li><a href="/speisekarte/${c.id}/">${esc(c.title)}</a></li>`)
  .join('');

const header = (path) => `
<header class="site-header" data-header>
  <div class="site-header__bar">
    <a class="site-header__logo" href="/" aria-label="${esc(site.fullName)} – Startseite">${badge()}</a>
    <nav class="main-nav" aria-label="Hauptnavigation">
      <ul class="main-nav__list" role="list">
        ${nav
          .map((n) => {
            const cur = current(n.href, path) ? ' aria-current="page"' : '';
            if (!n.menu) return `<li><a href="${n.href}"${cur}>${esc(n.label)}</a></li>`;
            return `<li class="has-sub" data-dropdown>
              <a href="${n.href}"${cur}>${esc(n.label)}</a>
              <button class="sub-toggle" type="button" aria-expanded="false" aria-controls="sub-menu" data-dropdown-toggle>${icon('chevron')}<span class="sr-only">${esc(n.label)} aufklappen</span></button>
              <ul class="sub-menu" id="sub-menu" role="list">${subMenu()}</ul>
            </li>`;
          })
          .join('')}
      </ul>
    </nav>
    <div class="header-cta">
      <a class="header-cta__res" href="/kontakt/#reservierung">${icon('phone')}<span>Reservierung</span></a>
      ${orderBtn('Online bestellen', 'solid btn--sm')}
    </div>
    <button class="burger" type="button" aria-expanded="false" aria-controls="mobile-nav" data-nav-toggle>
      <span class="burger__lines" aria-hidden="true"></span><span class="sr-only">Menü öffnen</span>
    </button>
  </div>
</header>

<div class="mobile-nav" id="mobile-nav" data-mobile-nav hidden>
  <nav aria-label="Mobile Navigation">
    <ul class="mobile-nav__list" role="list">
      ${nav
        .map((n) =>
          n.menu
            ? `<li><a href="${n.href}">${esc(n.label)}</a><ul class="mobile-nav__sub" role="list">${subMenu()}</ul></li>`
            : `<li><a href="${n.href}">${esc(n.label)}</a></li>`,
        )
        .join('')}
    </ul>
  </nav>
  <div class="mobile-nav__meta">
    ${orderBtn('Online bestellen', 'solid')}
    <a class="btn btn--gold" href="/kontakt/#reservierung">${icon('phone')} Reservierung</a>
    <p>Öffnungszeiten: ${hoursLines(' · ')}</p>
    <p>${addressLine()}</p>
  </div>
</div>`;

// Schwebende Bestell-Buttons (bisher: Uber Eats links, Lieferando rechts)
const floating = () => {
  const left = activeOrder().find((o) => o.id === 'ubereats');
  const right = activeOrder().find((o) => o.id === 'lieferando');
  const b = (o, side) =>
    o
      ? `<a class="float-order float-order--${side} platform platform--${o.id}" href="${esc(o.href)}" target="_blank" rel="noopener" style="--c:${o.color}" aria-label="Bei ${esc(o.name)} bestellen" title="${esc(o.name)}">${platformIcon(o.id)}</a>`
      : '';
  return b(left, 'left') + b(right, 'right');
};

const footer = () => `
<footer class="site-footer">
  <div class="site-footer__inner">
    <div class="site-footer__brand">
      ${badge('site-footer__badge', 'circle-sm')}
      <div>
        <p class="site-footer__name">Viet Roots</p>
        <p class="site-footer__sub">Asian Fusion</p>
        <p class="site-footer__addr">${addressLine()}</p>
      </div>
    </div>
    <div class="site-footer__info">
      <p class="site-footer__label">Öffnungszeiten</p>
      <p>${hoursLines()}</p>
      <p class="site-footer__label">Telefon</p>
      <p><a href="${site.phone.href}">${esc(site.phone.display)}</a></p>
    </div>
    <ul class="site-footer__links" role="list">
      <li><a href="/impressum/">Impressum</a></li>
      <li><a href="/datenschutz/">Datenschutz</a></li>
      <li><a href="${site.maps.link}" target="_blank" rel="noopener">Anfahrt</a></li>
    </ul>
    <ul class="site-footer__social" role="list">
      ${site.social.map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}">${icon(s.id)}</a></li>`).join('')}
    </ul>
  </div>
  <p class="site-footer__copy">Copyright © 2025 Hoangcaster</p>
</footer>

${floating()}

<dialog class="order-dialog" data-order-dialog aria-labelledby="order-title">
  <button class="dialog-close" type="button" data-dialog-close aria-label="Schließen">${icon('close')}</button>
  <h2 id="order-title" class="order-dialog__title">Online bestellen</h2>
  <p class="order-dialog__lead">Wählen Sie Ihren Lieferdienst – oder bestellen Sie telefonisch zur Abholung.</p>
  ${orderOptions()}
</dialog>`;

/** Komplette HTML-Seite */
export const page = (opts) => `<!doctype html>
<html lang="de">
<head>${head(opts)}
</head>
<body class="${opts.bodyClass || ''}">
<a class="skip" href="#main">Zum Inhalt springen</a>
${header(opts.path)}
<main id="main">
${opts.body}
</main>
${footer()}
${opts.after || ''}
</body>
</html>
`;
