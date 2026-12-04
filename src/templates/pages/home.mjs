// Startseite – Aufbau wie bisher:
// Hero-Slider → „Modern, Asian Fusion“ + 3 Info-Karten → Feature 1 →
// „Homemade Asian Food nach Hause“ → Feature 2 → Feature 3 → Galerie → Speisekarte.
import { site } from '../../data/site.mjs';
import { slides, welcome, lunchNote, features, delivery, happyHour, heroLead, gallery } from '../../data/home.mjs';
import { esc, icon, img, btn, orderBtn, price, platformBadges, roots, rootsBackdrop, hoursLines } from '../components.mjs';
import { findItem, publishedCategories } from '../menu-helpers.mjs';
import { catUrl } from './menu.mjs';

const heroSlider = () => `
<section class="hero" aria-roledescription="Karussell" aria-label="Willkommen bei Viet Roots" data-hero>
  ${slides
    .map(
      (s, i) => `
  <div class="hero__slide${i === 0 ? ' is-active' : ''}" role="group" aria-roledescription="Folie" aria-label="${i + 1} von ${slides.length}"${i ? ' aria-hidden="true"' : ''} data-slide>
    <div class="hero__media" data-parallax>${img(s.image, s.alt, { cls: 'hero__img', eager: i === 0 })}</div>
    <div class="hero__content">
      <p class="hero__brand">Viet Roots · Asian Fusion</p>
      ${i === 0 ? `<h1 class="hero__title">${esc(s.title)}<span class="sr-only"> – Viet Roots Asian Fusion, Hamburg</span></h1>` : `<p class="hero__title">${esc(s.title)}</p>`}
      <p class="hero__lead">${esc(heroLead)}</p>
      <div class="hero__btns">
        ${btn('/speisekarte/', 'Speisekarte', { variant: 'light' })}
        ${orderBtn('Online bestellen', 'solid')}
      </div>
      ${platformBadges('platforms--hero')}
    </div>
  </div>`,
    )
    .join('')}
  <div class="hero__dots" role="tablist" aria-label="Folie wählen">
    ${slides.map((s, i) => `<button type="button" role="tab" aria-selected="${i === 0}" aria-label="Folie ${i + 1}: ${esc(s.title)}" data-dot="${i}"></button>`).join('')}
  </div>
</section>`;

const welcomeSection = () => `
<section class="welcome" aria-labelledby="welcome-title">
  <h2 id="welcome-title" class="h-gold reveal">${esc(welcome.title)}</h2>
  <p class="welcome__text reveal">${esc(welcome.text)}</p>
  <ul class="info-cards" role="list">
    <li class="info-card reveal">
      <h3>Öffnungszeiten</h3>
      <p>${hoursLines()}</p>
    </li>
    <li class="info-card reveal">
      <a href="${site.phone.href}">
        <h3>Reservierung</h3>
        <p>Telefonisch unter<br>${esc(site.phone.display)}</p>
      </a>
    </li>
    <li class="info-card reveal">
      <a href="/kontakt/#abholen" data-order-open>
        <h3>Lieferservice</h3>
        <p>Klicken Sie hier, um online zu bestellen</p>
      </a>
    </li>
  </ul>
</section>`;

const feature = (f, i) => {
  const it = findItem(f.ref);
  const name = it.vi || it.name;
  return `
<article class="feature${i % 2 ? ' feature--flip' : ''} reveal" aria-labelledby="f-${it.no}">
  <div class="feature__text">
    <h2 class="feature__title" id="f-${it.no}">${esc(name)}</h2>
    ${f.sub ? `<p class="feature__sub">${esc(f.sub)}</p>` : ''}
    <p class="feature__desc">${esc(it.desc)}</p>
    ${f.note ? `<p class="feature__note">${esc(lunchNote)}</p>` : ''}
    <div class="feature__cta">${orderBtn('Online bestellen')}</div>
  </div>
  <a class="feature__media" href="${catUrl(it.category)}#item-${it.no}" aria-label="${esc(name)} in der Speisekarte ansehen">
    ${img(it.image, `${name} – Nr. ${it.no} bei Viet Roots`)}
  </a>
</article>`;
};

const deliverySection = () => `
<section class="delivery" aria-labelledby="delivery-title">
  <h2 id="delivery-title" class="h-gold h-gold--light reveal">${esc(delivery.title)}</h2>
  <p class="welcome__text reveal">${esc(delivery.text)}</p>
  <div class="reveal">${orderBtn('Online bestellen')}</div>
  ${roots('roots--sep')}
</section>`;

// Bildergalerie mit Gerichten aus der Karte – jedes Foto führt zum Gericht.
const gallerySection = () => `
<section class="gallery" aria-labelledby="gallery-title">
  <h2 id="gallery-title" class="h-gold reveal">${esc(gallery.title)}</h2>
  <p class="gallery__text reveal">${esc(gallery.text)}</p>
  <ul class="gallery__grid" role="list">
    ${gallery.refs
      .map((no) => {
        const it = findItem(no);
        const name = it.vi || it.name;
        return `<li class="gallery__item reveal"><a href="${catUrl(it.category)}#item-${it.no}">
      ${img(it.image, `${name} – Nr. ${it.no} bei Viet Roots`)}
      <span class="gallery__cap"><span class="gallery__name">${esc(name)}</span>${it.price != null ? `<span class="gallery__price">${price(it.price)}</span>` : ''}</span>
    </a></li>`;
      })
      .join('')}
  </ul>
  <figure class="gallery__spread reveal">${img(gallery.spread.image, gallery.spread.alt)}</figure>
</section>`;

// Speisekarte als PDF (wie auf der bisherigen Website) – Quelle: src/assets/files/
const MENU_PDF = '/assets/files/speisekarte-viet-roots.pdf';

const menuSection = () => {
  const mt = publishedCategories().find((c) => c.id === 'mittagstisch');
  return `
<section class="home-menu" aria-labelledby="menu-title">
  <h2 id="menu-title" class="h-gold h-gold--light reveal">Speisekarte</h2>
  <div class="home-menu__btns reveal">
    ${mt ? btn(catUrl('mittagstisch'), 'Mittagstisch') : ''}
    ${btn(MENU_PDF, 'Download Speisekarte', { external: true, attrs: 'download type="application/pdf"' })}
  </div>
</section>`;
};

// Popup „Happy Hour“: Original-Plakat der bisherigen Website. Der Text
// steckt im Bild, deshalb wird er komplett als Alt-Text mitgegeben.
const happyHourDialog = () => {
  if (!happyHour.active) return '';
  const alt = `Viet Roots ${happyHour.title}, ${happyHour.time[0]} bis ${happyHour.time[1]} Uhr. ${happyHour.tagline} ${happyHour.offer}. ${happyHour.points.join(', ')}. ${happyHour.cta}`;
  return `
<dialog class="hh" data-hh aria-label="${esc(happyHour.title)}">
  <button class="dialog-close" type="button" data-dialog-close aria-label="Schließen">${icon('close')}</button>
  <a class="hh__link" href="${happyHour.link}">${img(happyHour.image, alt, { cls: 'hh__img' }).replace('loading="lazy"', 'loading="eager"')}</a>
</dialog>`;
};

export const homePage = () => ({
  path: '/',
  title: 'Viet Roots Asian Fusion Hamburg – Vietnamesisches Restaurant in St. Georg',
  description:
    'Viet Roots – Modern, Asian Fusion in Hamburg St. Georg, Lange Reihe 1-5. Phở, Bún Bò Huế, Bánh Mỳ, Tapas und Cocktails. Täglich 11:30–22:00 Uhr, Lieferservice über Lieferando und Uber Eats.',
  bodyClass: 'page-home',
  body: `
${heroSlider()}
<div class="home-body">
  ${rootsBackdrop()}
  ${welcomeSection()}
  ${feature(features[0], 0)}
  ${deliverySection()}
  ${features.slice(1).map((f, i) => feature(f, i + 1)).join('')}
  ${gallerySection()}
  ${menuSection()}
</div>`,
  after: happyHourDialog(),
});
