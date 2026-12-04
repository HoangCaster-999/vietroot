// Menükarten: Übersicht (/speisekarte/) + je Kategorie eine eigene Seite
// (/speisekarte/<id>/) – wie die bisherigen Einzelseiten TAPAS, SÚP, SALAT …
import { site } from '../../data/site.mjs';
import { legend, menu } from '../../data/menu.mjs';
import { images } from '../../data/images.mjs';
import { menuHero } from '../../data/pages.mjs';
import { esc, icon, img, price, allergens, flag, vegLeaf, orderBtn, ornHead, ovalHero } from '../components.mjs';
import { publishedCategories } from '../menu-helpers.mjs';

const LETTERS = 'abcdefghij';
export const dishNo = (no) => (/^\d+$/.test(no) ? no.padStart(2, '0') : no);
export const catUrl = (id) => menu.find((c) => c.id === id)?.page || `/speisekarte/${id}/`;

const options = (it) =>
  it.options?.length
    ? `<ul class="dish__opts" role="list">
        ${it.options
          .map(
            (o, i) => `<li><span class="dish__opt-l">${LETTERS[i]}.</span><span class="dish__opt-n">${esc(o.name)}${allergens(o.allergens)}${
              o.veg ? vegLeaf() : ''
            }</span>${o.price != null ? `<span class="dish__opt-p">${price(o.price)}</span>` : ''}</li>`,
          )
          .join('')}
      </ul>`
    : '';

const tags = (it) => {
  const t = [];
  if (it.pieces) t.push(`<span class="tag">${it.pieces} Stk.</span>`);
  if (it.label) t.push(`<span class="tag">${esc(it.label)}</span>`);
  (it.flags || []).forEach((f) => t.push(flag(f)));
  return t.length ? `<p class="dish__tags">${t.join('')}</p>` : '';
};

/** Gerichtskarte (zentriert, wie die bisherige Karte). framed = Rahmen + Stern (Special-Seite) */
export const dishCard = (it, { framed = false, anchor = true } = {}) => `
<article class="dish${framed ? ' dish--framed' : ''} reveal"${anchor && it.no ? ` id="item-${esc(it.no)}"` : ''}>
  ${framed ? icon('star', 'dish__star') : ''}
  ${it.no ? `<span class="dish__no">${esc(dishNo(it.no))}</span>` : ''}
  <h3 class="dish__name">${esc(it.name)}${allergens(it.allergens)}</h3>
  ${it.vi && it.vi !== it.name ? `<p class="dish__vi" lang="vi">${esc(it.vi)}</p>` : ''}
  ${tags(it)}
  ${it.desc ? `<p class="dish__desc">${esc(it.desc)}</p>` : ''}
  ${options(it)}
  ${it.price != null ? `<p class="dish__price">${price(it.price)}</p>` : ''}
</article>`;

/** Bild-Slider (nur Gerichte mit Foto). link(it) → Ziel-URL */
export const dishSlider = (items, { link = (it) => `#item-${it.no}`, label = 'Bildergalerie' } = {}) => {
  const withImg = items.filter((it) => it.image);
  if (!withImg.length) return '';
  return `
<div class="slider reveal" data-slider>
  <button class="slider__btn slider__btn--prev" type="button" data-slider-prev aria-label="Vorherige Bilder">${icon('prev')}</button>
  <ul class="slider__track" role="list" aria-label="${esc(label)}" data-slider-track tabindex="0">
    ${withImg
      .map(
        (it) => `<li class="slide"><a href="${link(it)}">
      ${img(it.image, `${it.vi || it.name} – Nr. ${it.no}`)}
      <span class="slide__cap"><span class="slide__no">${esc(dishNo(it.no))}</span>${esc(it.vi || it.name)}</span>
    </a></li>`,
      )
      .join('')}
  </ul>
  <button class="slider__btn slider__btn--next" type="button" data-slider-next aria-label="Weitere Bilder">${icon('next')}</button>
</div>`;
};

export const legendBlock = () => `
<details class="legend reveal">
  <summary>Allergene &amp; Zusatzstoffe ${icon('chevron')}</summary>
  <div class="legend__body">
    <ul class="legend__flags" role="list">${['spicy', 'veg', 'lukewarm'].map((f) => `<li>${flag(f)}</li>`).join('')}</ul>
    <div class="legend__cols">
      <div><h3>Allergene</h3><dl>${Object.entries(legend.allergens).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
      <div><h3>Zusatzstoffe</h3><dl>${Object.entries(legend.additives).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>
    </div>
    <p class="legend__note">Alle Preise in Euro inkl. MwSt. Bei Fragen zu Allergenen sprechen Sie uns gerne an.</p>
  </div>
</details>`;

const catSwitch = (activeId) => `
<nav class="cat-switch" aria-label="Menükarten">
  <ul role="list">
    ${publishedCategories()
      .map((c) => `<li><a href="${catUrl(c.id)}"${c.id === activeId ? ' aria-current="page"' : ''}>${esc(c.title)}</a></li>`)
      .join('')}
  </ul>
</nav>`;

/** schema.org Menu aus denselben Daten */
const menuJsonLd = (cats) => ({
  '@context': 'https://schema.org',
  '@type': 'Menu',
  name: `Speisekarte ${site.fullName}`,
  url: `${site.url}/speisekarte/`,
  inLanguage: 'de',
  hasMenuSection: cats.map((c) => ({
    '@type': 'MenuSection',
    name: c.title,
    url: `${site.url}${catUrl(c.id)}`,
    hasMenuItem: c.items.map((it) => ({
      '@type': 'MenuItem',
      name: it.no ? `${it.no}. ${it.name}` : it.name,
      ...(it.desc ? { description: it.desc } : {}),
      ...(it.image ? { image: `${site.url}/assets/img/${images[it.image].file}` } : {}),
      ...((it.flags || []).includes('veg') ? { suitableForDiet: 'https://schema.org/VegetarianDiet' } : {}),
      ...(it.price != null
        ? { offers: { '@type': 'Offer', price: it.price.toFixed(2), priceCurrency: 'EUR' } }
        : it.options?.some((o) => o.price != null)
          ? {
              offers: it.options
                .filter((o) => o.price != null)
                .map((o) => ({ '@type': 'Offer', name: o.name, price: o.price.toFixed(2), priceCurrency: 'EUR' })),
            }
          : {}),
    })),
  })),
});

const orderCta = () => `
<div class="menu-cta reveal">
  ${orderBtn('Online bestellen')}
</div>`;

/** Fotokarte (Layout „photo“, z. B. Bánh Mỳ): großes Bild, darunter Text */
export const photoCard = (it) => `
<article class="pcard reveal"${it.no ? ` id="item-${esc(it.no)}"` : ''}>
  <figure class="pcard__media">
    ${img(it.image, `${it.vi || it.name} – Nr. ${it.no}`)}
    ${it.no ? `<span class="pcard__no">${esc(it.no)}</span>` : ''}
  </figure>
  <div class="pcard__body">
    <h3 class="pcard__name">${esc(it.name)}${allergens(it.allergens)}</h3>
    ${tags(it)}
    ${it.desc ? `<p class="pcard__desc">${esc(it.desc)}</p>` : ''}
    ${options(it)}
    ${it.price != null ? `<p class="pcard__price">${price(it.price)}</p>` : ''}
  </div>
</article>`;

const itemsBlock = (c) =>
  c.layout === 'photo'
    ? `<div class="pcard-grid">${c.items.map(photoCard).join('')}</div>`
    : `${dishSlider(c.items, { label: `Fotos: ${c.title}` })}
  <div class="dish-grid">
    ${c.items.map((it) => dishCard(it)).join('')}
  </div>`;

/** Einzelseite je Kategorie */
export const categoryPage = (c) => ({
  path: catUrl(c.id),
  title: c.page ? `${c.title} – Vietnamesische Sandwiches | Viet Roots Hamburg` : `${c.title} – Speisekarte Viet Roots Asian Fusion Hamburg`,
  description: `${c.intro || c.subtitle} ${c.title} bei Viet Roots, Lange Reihe 1-5, Hamburg St. Georg – mit Preisen und Allergenen.`.slice(0, 300),
  bodyClass: 'page-inner page-cat',
  ogImage: images[c.cover]?.file,
  body: `
${ovalHero({ title: c.title, lead: c.intro, image: c.cover, alt: `${c.title} bei Viet Roots` })}
${catSwitch(c.id)}
<section class="menu-sec" aria-labelledby="h-${c.id}">
  ${ornHead({ title: esc(c.title), sub: c.subtitle, id: `h-${c.id}` })}
  ${c.note ? `<p class="menu-sec__note">${esc(c.note)}</p>` : ''}
  ${itemsBlock(c)}
  ${orderCta()}
  ${legendBlock()}
</section>`,
});

/** Übersicht „Menükarten“ */
export const menuPage = () => {
  const cats = publishedCategories();
  const count = cats.reduce((n, c) => n + c.items.length, 0);
  return {
    path: '/speisekarte/',
    title: 'Menükarten – Speisekarte Viet Roots Asian Fusion Hamburg | Phở, Bánh Mỳ, Tapas',
    description: `Die Speisekarte von Viet Roots in Hamburg St. Georg: ${count} hausgemachte Gerichte – Tapas, Súp, Salat, Nudelgerichte, Nudelsuppen, Reisgerichte, Bánh Mỳ und Desserts.`,
    bodyClass: 'page-inner page-menu',
    jsonld: [menuJsonLd(cats)],
    body: `
${ovalHero(menuHero)}
<section class="menu-sec" aria-labelledby="h-cats">
  ${ornHead({ title: 'Speisekarte', sub: 'Wählen Sie eine Kategorie', id: 'h-cats' })}
  <ul class="cat-tiles" role="list">
    ${cats
      .map(
        (c) => `<li class="reveal"><a class="cat-tile" href="${catUrl(c.id)}">
      ${img(c.cover, `${c.title} bei Viet Roots`)}
      <span class="cat-tile__body">
        <span class="cat-tile__title">${esc(c.title)}</span>
        <span class="cat-tile__sub">${esc(c.subtitle)} · ${c.items.length} ${c.items.length === 1 ? 'Gericht' : 'Gerichte'}</span>
      </span>
    </a></li>`,
      )
      .join('')}
    <li class="reveal"><a class="cat-tile cat-tile--drinks" href="/getraenke/">
      <span class="cat-tile__body">
        <span class="cat-tile__title">Getränke</span>
        <span class="cat-tile__sub">Kaffee, Tee, Cocktails &amp; Wein</span>
      </span>
    </a></li>
  </ul>
  ${orderCta()}
  ${legendBlock()}
</section>`,
  };
};
