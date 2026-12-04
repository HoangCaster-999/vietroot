// SPECIAL – Aufbau wie die bisherige Seite „Viet Roots Special“:
// ovaler Kopf → Specials-Slider → Spezialitäten → Signature Drinks → Bánh Mỳ.
import { special } from '../../data/pages.mjs';
import { esc, ornHead, ovalHero } from '../components.mjs';
import { findItem, findDrink } from '../menu-helpers.mjs';
import { dishCard, dishSlider, catUrl } from './menu.mjs';
import { drinkCard } from './drinks.mjs';

export const specialPage = () => {
  const link = (it) => `${catUrl(it.category)}#item-${it.no}`;
  return {
    path: '/specials/',
    title: 'Viet Roots Special – Phở Đặc Biệt, Phở Sốt Vang & Bánh Mỳ | Hamburg',
    description:
      'Soul Food from Vietnam: die Specials von Viet Roots Hamburg – Phở Đặc Biệt, Phở Sốt Vang, Bánh Mỳ Chảo, Signature Drinks und Bánh Mỳ.',
    bodyClass: 'page-inner page-special',
    body: `
${ovalHero(special.hero)}
<section class="menu-sec" aria-labelledby="h-specials">
  <header class="menu-title reveal">
    <h2 id="h-specials">${esc(special.slider.title)}</h2>
    <p>${esc(special.slider.kicker)}</p>
  </header>
  <p class="menu-sec__intro reveal">${esc(special.slider.text)}</p>
  ${dishSlider(special.slider.refs.map(findItem), { link, label: 'Specials' })}
</section>
${special.sections
  .map(
    (s, i) => `
<section class="menu-sec menu-sec--tight" aria-labelledby="h-sp-${i}">
  ${ornHead({ title: esc(s.title), sub: s.sub, id: `h-sp-${i}` })}
  <div class="dish-grid${s.drinks || s.refs?.length === 2 ? ' dish-grid--2' : ''}">
    ${
      s.drinks
        ? s.drinks.map((n) => drinkCard(findDrink(n), null, { framed: true })).join('')
        : s.refs.map((no) => dishCard(findItem(no), { framed: true, anchor: false })).join('')
    }
  </div>
  ${s.more ? `<div class="menu-cta reveal"><a class="btn" href="${s.more.href}">${esc(s.more.label)}</a></div>` : ''}
</section>`,
  )
  .join('')}`,
  };
};
