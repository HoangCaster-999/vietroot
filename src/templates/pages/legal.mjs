// Impressum & Datenschutz.
// Es werden nur Angaben veröffentlicht, die tatsächlich vorliegen.
// Fehlende Pflichtangaben (site.legal.* = null) bitte in site.mjs ergänzen –
// der Build gibt dazu eine Warnung aus.
import { site, activeOrder } from '../../data/site.mjs';
import { esc, btn } from '../components.mjs';

const L = site.legal;
const operatorLines = () =>
  [L.operator || site.fullName, L.representative && `Vertreten durch: ${L.representative}`]
    .filter(Boolean)
    .map((l) => `${esc(l)}<br>`)
    .join('');

const legalShell = (kicker, title, body) => `
<section class="legal">
  <header class="menu-title"><h1>${esc(title)}</h1><p>${esc(kicker)}</p></header>
  <div class="prose">
    ${body}
  </div>
</section>`;

export const missingLegal = () =>
  Object.entries({ operator: 'Betreiber/Firma', representative: 'Inhaber/Vertretung', email: 'E-Mail', vatId: 'USt-IdNr.' })
    .filter(([k]) => !L[k])
    .map(([, v]) => v);

export const impressumPage = () => ({
  path: '/impressum/',
  title: 'Impressum – Viet Roots Asian Fusion Hamburg',
  description: 'Impressum und Anbieterkennzeichnung von Viet Roots Asian Fusion, Lange Reihe 1-5, 20099 Hamburg.',
  bodyClass: 'page-inner page-legal',
  body: legalShell(
    'Rechtliches',
    'Impressum',
    `
<h2>Angaben gemäß § 5 DDG</h2>
<p>${operatorLines()}${esc(site.address.street)}<br>${esc(site.address.zip)} ${esc(site.address.city)}<br>Deutschland</p>

<h2>Kontakt</h2>
<p>Telefon: <a href="${site.phone.href}">${esc(site.phone.intl)}</a>${L.email ? `<br>E-Mail: <a href="mailto:${esc(L.email)}">${esc(L.email)}</a>` : ''}</p>

${L.register ? `<h2>Registereintrag</h2><p>${esc(L.register)}</p>` : ''}
${L.vatId ? `<h2>Umsatzsteuer-ID</h2><p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz: ${esc(L.vatId)}</p>` : ''}

<h2>Haftung für Inhalte</h2>
<p>Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte – insbesondere der Speisekarte, Preise und Allergenangaben – können wir jedoch keine Gewähr übernehmen. Maßgeblich ist die Karte im Restaurant.</p>

<h2>Haftung für Links</h2>
<p>Unsere Website enthält Links zu externen Websites Dritter (z. B. ${activeOrder().map((o) => o.name).join(', ')}, Google Maps, Instagram, Facebook), auf deren Inhalte wir keinen Einfluss haben. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich.</p>`,
  ),
});

export const datenschutzPage = () => ({
  path: '/datenschutz/',
  title: 'Datenschutzerklärung – Viet Roots Asian Fusion Hamburg',
  description: 'Datenschutzerklärung der Website von Viet Roots Asian Fusion Hamburg.',
  bodyClass: 'page-inner page-legal',
  body: legalShell(
    'Rechtliches',
    'Datenschutz',
    `
<h2>1. Verantwortlicher</h2>
<p>Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:</p>
<p>${operatorLines()}${esc(site.address.street)}<br>${esc(site.address.zip)} ${esc(site.address.city)}<br>Telefon: <a href="${site.phone.href}">${esc(site.phone.intl)}</a>${L.email ? `<br>E-Mail: <a href="mailto:${esc(L.email)}">${esc(L.email)}</a>` : ''}</p>

<h2>2. Grundsätze</h2>
<p>Diese Website ist eine reine Informationsseite. Wir setzen keine Cookies, keine Analyse- oder Tracking-Werkzeuge und keine Werbe-Pixel ein. Es gibt kein Kontaktformular und kein Kundenkonto.</p>

<h2>3. Server-Logfiles</h2>
<p>Beim Aufruf der Website verarbeitet unser Hosting-Anbieter automatisch technische Informationen, die Ihr Browser übermittelt (IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, Referrer-URL, Browsertyp und Betriebssystem). Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse liegt in der sicheren und stabilen Bereitstellung der Website. Die Daten werden nicht mit anderen Datenquellen zusammengeführt und nach kurzer Zeit gelöscht.</p>

<h2>4. Schriftarten</h2>
<p>Die auf dieser Website verwendeten Schriftarten sind lokal auf unserem Server eingebunden. Es findet keine Verbindung zu Servern von Google oder anderen Schriftanbietern statt.</p>

<h2>5. Externe Links: Google Maps, Lieferdienste und soziale Netzwerke</h2>
<p>Wir verlinken auf Google Maps („Anfahrt“), ${activeOrder().map((o) => o.name).join(', ')}, Instagram und Facebook. Es handelt sich um einfache Links – beim Besuch unserer Website werden keine Daten an diese Anbieter übertragen und keine Inhalte dieser Anbieter eingebettet. Erst wenn Sie einen Link anklicken, gelten die Datenschutzbestimmungen des jeweiligen Anbieters.</p>

<h2>6. Lokale Speicherung im Browser</h2>
<p>Damit der Hinweis zur Happy Hour nicht bei jedem Seitenaufruf erneut erscheint, wird nach dem Schließen ein Merker im Sitzungsspeicher Ihres Browsers (sessionStorage) abgelegt. Er enthält keine personenbezogenen Daten, wird nicht an uns übertragen und beim Schließen des Browser-Tabs automatisch gelöscht (§ 25 Abs. 2 Nr. 2 TDDDG).</p>

<h2>7. Telefonische Reservierung</h2>
<p>Wenn Sie telefonisch reservieren, verarbeiten wir Ihren Namen, Ihre Telefonnummer sowie Datum, Uhrzeit und Personenzahl ausschließlich zur Durchführung der Reservierung (Art. 6 Abs. 1 lit. b DSGVO) und löschen diese Daten nach dem Besuch.</p>

<h2>8. Ihre Rechte</h2>
<p>Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21). Eine erteilte Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen. Außerdem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren – zuständig ist der Hamburgische Beauftragte für Datenschutz und Informationsfreiheit.</p>

<h2>9. Aktualität</h2>
<p>Stand dieser Datenschutzerklärung: ${new Date().toLocaleDateString('de-DE', { month: 'long', year: 'numeric' })}.</p>`,
  ),
});

export const notFoundPage = () => ({
  path: '/404.html',
  title: 'Seite nicht gefunden – Viet Roots Hamburg',
  description: 'Diese Seite existiert nicht.',
  noindex: true,
  bodyClass: 'page-inner page-404',
  body: `
<section class="legal legal--center">
  <header class="menu-title"><h1>Diese Seite gibt es nicht.</h1><p>Fehler 404</p></header>
  <p>Vielleicht finden Sie in unseren Menükarten, was Sie suchen.</p>
  <div class="btn-row">${btn('/speisekarte/', 'Zu den Menükarten')}${btn('/', 'Zur Startseite')}</div>
</section>`,
});
