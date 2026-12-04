// Zentrale Stammdaten von Viet Roots.
// Alles, was an mehreren Stellen erscheint (Öffnungszeiten, Telefon, Links),
// steht NUR hier – Templates lesen ausschließlich aus dieser Datei.

export const site = {
  name: 'Viet Roots',
  fullName: 'Viet Roots Asian Fusion',
  tagline: 'Asian Fusion · Tapas & Streetfood',
  url: 'https://www.vietrootsasianfusion.de',
  locale: 'de_DE',

  address: {
    street: 'Lange Reihe 1-5',
    zip: '20099',
    city: 'Hamburg',
    district: 'St. Georg',
    country: 'DE',
  },

  phone: {
    display: '040 89727786',
    href: 'tel:+494089727786',
    intl: '+49 40 89727786',
  },

  // Öffnungszeiten – Stand Kundenvorgabe: täglich 11:30–22:00 Uhr.
  // days: 0 = Montag … 6 = Sonntag
  hours: [
    { label: 'Montag – Sonntag', days: [0, 1, 2, 3, 4, 5, 6], open: '11:30', close: '22:00' },
  ],

  // Bestell-Plattformen (Links von der bisherigen Website übernommen,
  // Tracking-Parameter entfernt).
  order: [
    {
      id: 'lieferando',
      name: 'Lieferando',
      href: 'https://www.lieferando.de/speisekarte/viet-roots',
      note: 'Lieferung & Abholung',
      color: '#ff8000',
    },
    {
      id: 'ubereats',
      name: 'Uber Eats',
      href: 'https://www.ubereats.com/de/store/viet-roots/hC5oYDuJU_2emDW2vCGl8w',
      note: 'Lieferung nach Hause',
      color: '#06c167',
    },
    {
      // DEAKTIVIERT: Link der alten Website liefert 404 (geprüft 01.12.2026).
      // Bei neuem Wolt-Eintrag href aktualisieren und active auf true setzen.
      id: 'wolt',
      name: 'Wolt',
      href: 'https://wolt.com/de/deu/hamburg/restaurant/viet-roots-asia-fusion',
      note: 'Lieferung nach Hause',
      color: '#009de0',
      active: false,
    },
  ],

  maps: {
    // „Anfahrt“ – öffnet Google Maps in neuem Tab (keine eingebettete Karte).
    link: 'https://maps.app.goo.gl/pVwtn7aSCeubhvuJ7',
  },

  social: [
    { id: 'instagram', name: 'Instagram', href: 'https://www.instagram.com/viet_roots/' },
    { id: 'facebook', name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61576131725389' },
  ],

  // Rechtliche Angaben. Felder mit null sind auf der alten Website nicht
  // veröffentlicht und müssen vom Betreiber ergänzt werden – sie werden
  // erst angezeigt, sobald sie ausgefüllt sind.
  legal: {
    operator: null,        // z. B. 'Viet Roots GmbH' oder Name des Inhabers
    representative: null,  // Vertretungsberechtigte Person / Inhaber
    email: null,           // Kontakt-E-Mail
    register: null,        // z. B. 'Amtsgericht Hamburg, HRB …'
    vatId: null,           // USt-IdNr. gem. § 27a UStG
  },
};

/** Nur aktive Bestell-Plattformen (keine toten Links auf der Website). */
export const activeOrder = () => site.order.filter((o) => o.active !== false);
export const orderNames = () => {
  const n = activeOrder().map((o) => o.name);
  return n.length > 1 ? `${n.slice(0, -1).join(', ')} und ${n.at(-1)}` : n.join('');
};

// Hauptnavigation – gleiche Reihenfolge wie auf der bisherigen Website.
// „Menükarten“ klappt die Speisekarten-Kategorien aus (menu: true).
export const nav = [
  { href: '/', label: 'Home' },
  { href: '/specials/', label: 'Special' },
  { href: '/banh-my/', label: 'Bánh Mỳ' },
  { href: '/getraenke/', label: 'Getränke' },
  { href: '/speisekarte/', label: 'Menükarten', menu: true },
  { href: '/kontakt/', label: 'Kontakt' },
  { href: '/karriere-jobs/', label: 'Karriere/Jobs' },
];

// Alte Webcake-URLs → neue Ziele (es werden Weiterleitungsseiten erzeugt,
// damit bestehende Links und Google-Einträge weiter funktionieren).
export const legacyRedirects = {
  'Tapas': '/speisekarte/tapas/',
  'TAPAS': '/speisekarte/tapas/',
  'Sup': '/speisekarte/suppen/',
  'SALAT': '/speisekarte/salat/',
  'NUDELGERICHTE': '/speisekarte/nudelgerichte/',
  'NUDELGERICHTE-03': '/speisekarte/nudelgerichte/',
  'NUDELSUPPEN': '/speisekarte/nudelsuppen/',
  'REISGERICHTE': '/speisekarte/reisgerichte/',
  'DESSERTS': '/speisekarte/desserts/',
  'SPECIAL': '/specials/',
  'Drinks': '/getraenke/',
  'Kontak': '/kontakt/',
  'Karriere/Jobs': '/karriere-jobs/',
  'Mittagstisch-01': '/speisekarte/',
  'speisekarte/banh-my': '/banh-my/',
};
