// Inhalte der Unterseiten (Special, Getränke, Kontakt, Karriere/Jobs).
// Texte übernommen von der bisherigen Website; Gerichte per Nummer aus menu.mjs.

// Hinweis unter jedem Kopfbild (wie bisher)
export const lunchDrink = ['Gratis Softgetränk', '(gültig für alle Mittagsgerichte)'];

export const special = {
  hero: { title: 'Viet Roots Special', lead: 'Soul Food from Vietnam: Gerichte, die Geschichte erzählen', image: 'foto-phodacbiet', alt: 'Phở Đặc Biệt' },
  slider: {
    title: 'Specials',
    kicker: 'Empfehlungen des Hauses',
    text: 'Unsere Lieblinge aus Hanoi, Huế und Saigon – traditionell zubereitet, mit Liebe serviert.',
    refs: ['23', '26', 'B7', 'B4'],
  },
  sections: [
    // Auf der Special-Seite nur die zwei besonderen Bánh Mỳ – alle B1–B7 auf /banh-my/
    { title: 'Spezialitäten', sub: 'Hausgemachte Klassiker', refs: ['23', '26'] },
    { title: 'Bánh Mỳ Spezial', sub: 'Unsere zwei besonderen Bánh Mỳ', refs: ['B7', 'B4'], more: { href: '/banh-my/', label: 'Alle Bánh Mỳ ansehen' } },
    // Getränke per Name aus drinks.mjs
    { title: 'Signature Drinks', sub: 'Kaffee & Cocktails', drinks: ['Ca Phe Muoi', 'Viet Roots Mule', 'Lemongrass Mule', 'Vietnamese Espresso Martini'] },
  ],
};

export const drinksHero = {
  title: 'Drinks',
  lead: 'Cheers to Vietnam! Genießen Sie klassische Drinks und asiatische Kreationen',
  image: 'pdf-tea',
  alt: 'Hausgemachter Tee mit Orange, Minze und Gojibeeren',
};

export const menuHero = {
  title: 'Menükarten',
  lead: 'Traditionelle vietnamesische Küche – frisch, authentisch und mit Liebe hausgemacht.',
  image: 'banhmithapcam',
  alt: 'Bánh Mỳ Thập Cẩm',
};

// Bildleiste oben auf Kontakt- und Karriere-Seite (4 Fotos)
export const contactStrip = [
  { key: 'tomchiencom', alt: 'Tom Chien Com – knusprige Garnelen' },
  { key: 'banhmichao', alt: 'Bánh Mỳ Chảo' },
  { key: 'goicuon', alt: 'Goi Cuon – Sommerrollen' },
  { key: 'comvit', alt: 'Com Vit Nuong – gegrillte Entenbrust' },
];
export const careerStrip = [
  { key: 'gyoza', alt: 'Gyoza – gedämpfte Teigtaschen' },
  { key: 'mochi', alt: 'Mochi Eis' },
  { key: 'bokho', alt: 'Bo Kho – geschmortes Rindfleisch' },
  { key: 'pdf-street', alt: 'Straßenhändlerin mit Nón lá in Vietnam' },
];

export const career = {
  title: 'Karriere/Jobs',
  service: {
    title: 'Service',
    lead: 'Genießen Sie authentische vietnamesische Küche in stilvoller Atmosphäre – mitten im Herzen von Hamburg.',
    // {orderNames} wird beim Rendern ersetzt
    items: [
      { icon: '📦', title: 'Takeaway & Lieferung', text: 'Alle Gerichte sind auch zum Mitnehmen verfügbar. Lieferung über unsere Partner ({orderNames}) möglich.' },
      { icon: '📅', title: 'Reservierungen für Gruppen', text: 'Ob Familienfeier oder Firmenessen – wir bieten Platz und passende Menüs für Ihre Events.' },
      { icon: '🎁', title: 'Geschenkgutscheine', text: 'Schenken Sie Genuss! Unsere Gutscheine sind das perfekte Geschenk für jeden Anlass.' },
      { icon: '🕐', title: 'Schneller Mittagstisch', text: 'Wechselndes Mittagsmenü – ideal für Ihre Mittagspause! Von Montag bis Freitag, 11:30 – 15:00 Uhr.' },
    ],
  },
  kitchen: {
    title: 'Küche',
    lead: 'Authentisch. Frisch. Leidenschaftlich.',
    text: 'Tauchen Sie ein in die Welt der vietnamesischen Aromen – eine Küche voller Frische, Balance und Tradition. Bei Viet Roots legen wir besonderen Wert auf hochwertige Zutaten und sorgfältige Zubereitung.',
    subtitle: 'Was uns besonders macht:',
    items: [
      { title: 'Frische Zutaten jeden Tag', text: 'Gemüse, Kräuter und Fleisch werden täglich frisch bezogen – für vollen Geschmack und beste Qualität.' },
      { title: 'Tradition trifft Moderne', text: 'Klassische Rezepte aus Vietnam kombiniert mit moderner Präsentation – authentisch und kreativ.' },
      { title: 'Hausgemachte Saucen & Marinaden', text: 'Jede Sauce entsteht in unserer Küche – frei von Konservierungsstoffen, mit viel Liebe und Geduld.' },
      { title: 'Vegetarische & vegane Optionen', text: 'Unsere Speisekarte bietet viele fleischfreie Alternativen, die genauso aromatisch und sättigend sind.' },
      { title: 'Würze nach Ihrem Geschmack', text: 'Von mild bis feurig – bei uns bestimmen Sie die Schärfe.' },
    ],
  },
};
