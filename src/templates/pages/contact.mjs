// Kontakt & Karriere/Jobs – Aufbau wie bisher: Fotoleiste (4 Bilder) und
// darunter drei Spalten auf dunklem Grund.
// Hinweis: Das bisherige E-Mail-Formular wird NICHT nachgebaut – es gibt
// keine veröffentlichte E-Mail-Adresse und keinen Versand-Server (kein toter Button).
// Sobald site.legal.email gesetzt ist, erscheint ein mailto-Link.
import { site, orderNames } from '../../data/site.mjs';
import { contactStrip, careerStrip, career } from '../../data/pages.mjs';
import { esc, icon, img, btn, orderOptions, hoursLines, addressLine } from '../components.mjs';

const strip = (pics, title) => `
<section class="photo-strip" aria-label="${esc(title)}">
  <ul role="list">${pics.map((p, i) => `<li>${img(p.key, p.alt, { eager: i < 2 })}</li>`).join('')}</ul>
  <h1 class="photo-strip__title">${esc(title)}</h1>
</section>`;

const reachCol = (title, text, id = '') => `
<section class="col reveal"${id ? ` id="${id}"` : ''} aria-labelledby="c-reach">
  <h2 class="col__title" id="c-reach">${esc(title)}</h2>
  <p>${text}</p>
  <p class="col__label">Telefon:</p>
  <p><a class="col__phone" href="${site.phone.href}">${esc(site.phone.intl)}</a></p>
  ${site.legal.email ? `<p class="col__label">E-Mail:</p><p><a href="mailto:${esc(site.legal.email)}">${esc(site.legal.email)}</a></p>` : ''}
  <ul class="col__social" role="list">
    ${site.social.map((s) => `<li><a href="${s.href}" target="_blank" rel="noopener">${icon(s.id)}<span>${s.name}</span></a></li>`).join('')}
  </ul>
  ${btn(site.phone.href, 'Anrufen')}
</section>`;

export const contactPage = () => ({
  path: '/kontakt/',
  title: 'Kontakt, Reservierung & Anfahrt – Viet Roots Hamburg, Lange Reihe',
  description: `Viet Roots Asian Fusion, ${site.address.street}, ${site.address.zip} ${site.address.city}. Tisch reservieren unter ${site.phone.display}. Täglich ${site.hours[0].open}–${site.hours[0].close} Uhr geöffnet.`,
  bodyClass: 'page-inner page-contact',
  body: `
${strip(contactStrip, 'Kontakt')}
<div class="cols">
  ${reachCol('Reservierung', 'Reservieren Sie Ihren Tisch gerne telefonisch – auch für Gruppen, Familienfeiern und Firmenessen.', 'reservierung')}
  <section class="col reveal" id="anfahrt" aria-labelledby="c-visit">
    <h2 class="col__title" id="c-visit">Besuchen Sie uns!</h2>
    <p class="col__label">Öffnungszeiten</p>
    <p>${hoursLines()}</p>
    <p class="col__label">Adresse:</p>
    <address>${esc(site.address.street)}<br>${esc(site.address.zip)} ${esc(site.address.city)}</address>
    ${btn(site.maps.link, 'Anfahrt', { external: true })}
  </section>
  <section class="col reveal" id="abholen" aria-labelledby="c-pickup">
    <h2 class="col__title" id="c-pickup">zum Abholen</h2>
    <p class="col__label">Telefon:</p>
    <p><a class="col__phone" href="${site.phone.href}">${esc(site.phone.intl)}</a></p>
    <p class="col__label">Online bestellen:</p>
    ${orderOptions('order-list--compact')}
  </section>
</div>`,
});

export const careerPage = () => ({
  path: '/karriere-jobs/',
  title: 'Karriere/Jobs – Service & Küche bei Viet Roots Hamburg',
  description: 'Viet Roots Asian Fusion in Hamburg St. Georg: Service und Küche – authentisch, frisch, leidenschaftlich. Takeaway, Gruppenreservierungen, Gutscheine und Mittagstisch.',
  bodyClass: 'page-inner page-career',
  body: `
${strip(careerStrip, career.title)}
<div class="cols">
  ${reachCol('Kontakt', 'Sie haben Fragen oder Interesse an Viet Roots? Rufen Sie uns an oder schreiben Sie uns über Instagram oder Facebook.')}
  <section class="col reveal" aria-labelledby="c-service">
    <h2 class="col__title" id="c-service">${esc(career.service.title)}</h2>
    <p class="col__lead">${esc(career.service.lead)}</p>
    <ul class="col__list" role="list">
      ${career.service.items
        .map((s) => `<li><strong><span aria-hidden="true">${s.icon}</span> ${esc(s.title)}</strong>${esc(s.text.replace('{orderNames}', orderNames()))}</li>`)
        .join('')}
      <li><strong><span aria-hidden="true">📌</span> Sie finden uns hier:</strong><span aria-hidden="true">📍</span> ${addressLine()}<br><span aria-hidden="true">⏰</span> Täglich geöffnet von ${site.hours[0].open} – ${site.hours[0].close} Uhr</li>
    </ul>
    ${btn(site.maps.link, 'Anfahrt', { external: true })}
  </section>
  <section class="col reveal" aria-labelledby="c-kitchen">
    <h2 class="col__title" id="c-kitchen">${esc(career.kitchen.title)}</h2>
    <p class="col__lead">${esc(career.kitchen.lead)}</p>
    <p>${esc(career.kitchen.text)}</p>
    <p class="col__label">${esc(career.kitchen.subtitle)}</p>
    <ul class="col__list col__list--check" role="list">
      ${career.kitchen.items.map((k) => `<li><strong>${icon('check')} ${esc(k.title)}</strong>${esc(k.text)}</li>`).join('')}
    </ul>
  </section>
</div>`,
});
