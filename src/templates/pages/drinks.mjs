// Getränke – Aufbau wie die bisherige Seite „Drinks“ (ovaler Kopf + Karte).
import { drinks, drinksNote } from '../../data/drinks.mjs';
import { drinksHero } from '../../data/pages.mjs';
import { esc, price, allergens, ornHead, ovalHero, img } from '../components.mjs';

const sizesBlock = (g) => `
<ul class="dlist" role="list">
  ${g.items
    .map(
      (d) => `<li class="dlist__row reveal">
    <div class="dlist__name"><span>${esc(d.name)}${allergens(d.allergens)}</span>${d.note ? `<small>${esc(d.note)}</small>` : ''}</div>
    <div class="dlist__prices">${d.prices.map((p) => `<span class="dlist__p"><small>${esc(p.size)}</small>${price(p.price)}</span>`).join('')}</div>
  </li>`,
    )
    .join('')}
</ul>`;

/** Getränk als Karte (wie Gerichte). */
export const drinkCard = (d, i, { framed = false } = {}) => `
<article class="dish${framed ? ' dish--framed' : ''}${d.image ? ' has-photo' : ''} reveal">
  ${d.image ? `<figure class="drink-photo">${img(d.image, d.name)}</figure>` : i != null ? `<span class="dish__no">${String(i + 1).padStart(2, '0')}</span>` : ''}
  <h3 class="dish__name">${esc(d.name)}${allergens(d.allergens)}</h3>
  ${d.label ? `<p class="dish__tags"><span class="tag">${esc(d.label)}</span></p>` : ''}
  ${d.desc ? `<p class="dish__desc">${esc(d.desc)}</p>` : ''}
  ${d.extra ? `<p class="dish__extra">${esc(d.extra)}</p>` : ''}
  ${d.price != null ? `<p class="dish__price">${price(d.price)}</p>` : ''}
</article>`;

const itemsBlock = (g) => `<div class="dish-grid">${g.items.map((d, i) => drinkCard(d, i)).join('')}</div>`;

const wineBlock = (g) => `
<div class="wine">
  ${g.groups
    .map(
      (w) => `<div class="wine__group reveal">
    <table class="wine__table">
      <caption>${esc(w.title)}</caption>
      <thead><tr><th scope="col"><span class="sr-only">Wein</span></th>${w.columns.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
      <tbody>
        ${w.items
          .map(
            (it) => `<tr>
          <th scope="row"><span class="wine__name">${esc(it.name)}${allergens(it.allergens)}</span>${it.origin ? `<small>${esc(it.origin)}</small>` : ''}${it.taste ? `<small class="wine__taste">${esc(it.taste)}</small>` : ''}</th>
          ${it.prices.map((p) => `<td>${p == null ? '<span aria-label="nicht erhältlich">–</span>' : price(p)}</td>`).join('')}
        </tr>`,
          )
          .join('')}
      </tbody>
    </table>
  </div>`,
    )
    .join('')}
</div>`;

const RENDER = { sizes: sizesBlock, items: itemsBlock, wine: wineBlock };

export const drinksPage = () => ({
  path: '/getraenke/',
  title: 'Getränke – Vietnamesischer Kaffee, Tee & Cocktails | Viet Roots Hamburg',
  description:
    'Getränkekarte von Viet Roots Hamburg: Cà Phê Phin, Salzkaffee Ca Phe Muoi, hausgemachte Tees und Limonaden, asiatisches Bier, Signature-Cocktails mit Reisschnaps und Wein.',
  bodyClass: 'page-inner page-drinks',
  body: `
${ovalHero({ ...drinksHero, drinkNote: false })}
<div class="menu-sec">
  <header class="menu-title reveal"><h2>Getränke</h2><p>Drinks · Viet Roots</p></header>
  <nav class="cat-switch" aria-label="Getränkegruppen">
    <ul role="list">${drinks.map((g) => `<li><a href="#${g.id}">${esc(g.title)}</a></li>`).join('')}</ul>
  </nav>
  ${drinks
    .map(
      (g) => `
  <section class="drinks-group" id="${g.id}" aria-labelledby="h-${g.id}">
    ${ornHead({ title: esc(g.title), sub: [g.vi, g.subtitle].filter(Boolean).join(' – '), id: `h-${g.id}` })}
    ${g.cover ? `<figure class="drinks-cover reveal">${img(g.cover, g.title)}</figure>` : ''}
    ${RENDER[g.type](g)}
  </section>`,
    )
    .join('')}
  <p class="drinks-note">${esc(drinksNote)}</p>
  <p class="legend__note">Allergene und Zusatzstoffe: siehe <a href="/speisekarte/tapas/">Hinweise in den Menükarten</a>. Alle Preise in Euro inkl. MwSt.</p>
</div>`,
});
