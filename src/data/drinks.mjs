// GETRÄNKEKARTE – Quelle: „Menü-Vietroots-f1.pdf“, Seiten 18–23.
// type 'sizes'  → Zeilen mit Größen/Preisen  [{ size, price }]
// type 'items'  → Getränke mit Beschreibung und einem Preis
// image/cover = Bildschlüssel aus images.mjs (Fotos aus der PDF-Karte, S. 18–21)
// type 'wine'   → Weine mit Glas- und Flaschenpreis (columns)

export const drinks = [
  {
    id: 'softdrinks', title: 'Softdrinks', type: 'sizes',
    items: [
      { name: 'Magnus Wasser', note: 'still / sprudel', prices: [{ size: '0,25 l', price: 2.9 }, { size: '0,75 l', price: 6.5 }] },
      { name: 'Coca Cola / Zero', allergens: '1,2,4,9', prices: [{ size: '0,2 l', price: 2.9 }, { size: '0,4 l', price: 4.5 }] },
      { name: 'Fanta / Sprite', allergens: '2,4', prices: [{ size: '0,2 l', price: 2.9 }, { size: '0,4 l', price: 4.5 }] },
      { name: 'Ginger Beer', allergens: 'A', prices: [{ size: '0,4 l', price: 4.5 }] },
      { name: 'Ginger Ale', allergens: '2,4', prices: [{ size: '0,4 l', price: 4.5 }] },
      { name: 'Tonic Water', allergens: '2,4', prices: [{ size: '0,2 l', price: 3.5 }] },
      { name: 'Fritz Kola', allergens: '1,2,4,9', note: 'Original / Super Zero', prices: [{ size: '0,33 l', price: 3.9 }] },
    ],
  },
  {
    id: 'saefte', title: 'Säfte & Schorle', type: 'sizes',
    subtitle: 'Orange · Apfel · Rhabarber · Lychee · Mango · Maracuja',
    items: [
      { name: 'Säfte', prices: [{ size: '0,2 l', price: 3.2 }, { size: '0,4 l', price: 4.9 }] },
      { name: 'Schorle', prices: [{ size: '0,2 l', price: 2.9 }, { size: '0,4 l', price: 4.5 }] },
    ],
  },
  {
    id: 'kaffee', title: 'Vietnamese Coffee', vi: 'Cà Phê', type: 'items', cover: 'pdf-coffee-phin',
    subtitle: 'Traditionell aufgebrüht mit dem „Phin“-Filter',
    items: [
      { name: 'Ca Phe Phin', allergens: '9', label: 'warm', price: 4.5, desc: 'Der klassische, langsam aufgebrühte vietnamesische Kaffee mit dem „Phin“-Filter.' },
      { name: 'Ca Phe Phin Sua', allergens: '9,G', label: 'warm', price: 4.9, desc: 'Mit dem traditionellen „Phin“-Filter langsam gebrühter, kräftiger vietnamesischer Kaffee, der mit gesüßter Kondensmilch serviert wird.' },
      { name: 'Ca Phe Sua Da', allergens: '9,G', label: 'Eiskaffee', price: 5.5, desc: 'Der berühmte vietnamesische Eiskaffee, gesüßt mit Kondensmilch.' },
      { name: 'Ca Phe Muoi', allergens: '9', label: 'Eiskaffee', price: 5.5, desc: 'Eine seltene Spezialität aus Huế – Vietnam: Kräftiger vietnamesischer Kaffee, getoppt mit einer samtigen Creme aus Sahne und einer Prise Salz.' },
      { name: 'Ca Phe Cot Dua', allergens: '9,G', label: 'Eiskaffee', price: 5.5, desc: 'Vietnamesischer Kokos-Kaffee mit Kokosmilch und Kondensmilch – cremig & erfrischend.' },
    ],
  },
  {
    id: 'tee', title: 'Hot Tea', vi: 'Trà', type: 'items', cover: 'pdf-tea',
    subtitle: 'Hausgemachte Tees',
    items: [
      { name: 'Tra Xanh', price: 4.5, desc: 'Grüner Tee mit Gojibeeren' },
      { name: 'Tra Hoa Nhai', price: 4.5, desc: 'Jasmintee mit jungen Bio-Jasminblüten und Gojibeeren' },
      { name: 'Tra Gung', price: 4.5, desc: 'Frischer Ingwertee mit Orange, Gojibeeren und Honig' },
      { name: 'Tra Hoa Hong', price: 4.5, desc: 'Hibiskus-Tee mit Bio-Rosenblättern, Limette, Gojibeeren und Honig' },
      { name: 'Tra Bac Ha', price: 4.5, desc: 'Frischer Pfefferminztee mit Gojibeeren, Limette und Honig' },
      { name: 'Tra Cam Xa', price: 4.9, desc: 'Frischer Zitronengrastee mit Orange, Kaffirlimettenblatt und Honig' },
    ],
  },
  {
    id: 'homemade', title: 'Homemade Cold Drinks', type: 'items',
    subtitle: 'alkoholfrei · 0,4 l',
    items: [
      { name: 'Chanh Da', image: 'pdf-chanh-da', label: 'Vietnamesische Limettenlimonade', price: 5.9, desc: 'Limette, Zucker, Soda, Eis' },
      { name: 'Me Da', image: 'pdf-me-da', allergens: 'E', label: 'Vietnamesische Tamarind-Limonade', price: 5.9, desc: 'Tamarind, Ananas, Soda, Eis, Erdnuss (optional)' },
      { name: 'Chanh Leo', image: 'pdf-chanh-leo', label: 'Exotische Maracuja-Limonade', price: 6.5, desc: 'Maracuja, Zucker, Soda, Eis' },
      { name: 'Viet Roots Wild Berry', image: 'pdf-wild-berry', price: 6.5, desc: 'Schweppes Wild Berry, Limetten, Minze, Zucker, Berries, Eis' },
      { name: 'Citrus Aloe Fresh', image: 'pdf-citrus-aloe', price: 5.9, desc: 'Limetten, Aloe-Vera-Saft, Eis' },
      { name: 'Mango Lassi', image: 'pdf-mango-lassi', allergens: 'G', price: 5.9, desc: 'Milch, Mango, Joghurt, Eis' },
      { name: 'Sommer Lila Dream', image: 'pdf-lila-dream', price: 6.9, desc: 'Lychee, Ginger Beer, Limette, Butterfly-Pea-Tee, Eis' },
      { name: 'Tra Dao Cam Sa', image: 'pdf-tra-dao', label: 'Vietnamesischer Eistee', price: 6.9, desc: 'Pfirsich, Orange, Zitronengras, Zucker, Pfirsichsirup, Eis' },
      { name: 'Ginger Spark', image: 'pdf-ginger-spark', label: 'Vietnamesische Ingwer-Limonade', price: 6.9, desc: 'Ingwer, Limetten, Ginger Ale, Zucker, Soda, Eis' },
    ],
  },
  {
    id: 'bier', title: 'Beer', vi: 'Bia', type: 'sizes',
    items: [
      { name: 'Warsteiner vom Fass', allergens: 'A', prices: [{ size: '0,3 l', price: 3.9 }, { size: '0,5 l', price: 5.5 }] },
      { name: 'Alsterwasser', allergens: 'A', prices: [{ size: '0,3 l', price: 3.9 }, { size: '0,5 l', price: 5.5 }] },
      { name: 'Warsteiner alkoholfrei', allergens: 'A', note: '< 0,5 % vol', prices: [{ size: '0,33 l', price: 3.8 }] },
      { name: 'König Ludwig Weizen Hell', allergens: 'A', prices: [{ size: '0,5 l', price: 5.5 }] },
      { name: 'König Ludwig Weizen alkoholfrei', allergens: 'A', note: '< 0,5 % vol', prices: [{ size: '0,5 l', price: 5.5 }] },
      { name: 'Sai Gon Bier', allergens: 'A', note: '4,8 % vol · Vietnamesisches Lagerbier', prices: [{ size: '0,33 l', price: 4.5 }] },
      { name: 'Tiger Bier', allergens: 'A', note: '5 % vol · Mild-herbes Lager aus Singapur', prices: [{ size: '0,33 l', price: 4.5 }] },
      { name: 'Singha Bier', allergens: 'A', note: '5 % vol · Thailands bekanntestes Premium-Lager', prices: [{ size: '0,33 l', price: 4.5 }] },
    ],
  },
  {
    id: 'aperitifs', title: 'Aperitifs', type: 'items',
    items: [
      { name: 'Aperol Spritz', image: 'pdf-aperol', price: 7.9, desc: 'Aperol, Prosecco, Orange, Soda, Eis' },
      { name: 'Aperol Maracuja Spritz', image: 'pdf-aperol-mara', price: 7.9, desc: 'Aperol, Maracuja, Prosecco, Orange, Soda, Eis' },
      { name: 'Hugo', image: 'pdf-hugo', price: 7.9, desc: 'Prosecco, Holunderblütensirup, Minze, Limetten, Soda, Eis' },
      { name: 'Lillet Wild Berry', image: 'pdf-lillet', price: 7.9, desc: 'Lillet, Thomas Henry Wild Berry, Beeren, Eis' },
      { name: 'Sarti Spritz', image: 'pdf-sarti', price: 7.9, desc: 'Sarti Rosa, Prosecco, Limetten, Soda, Eis' },
      { name: 'Averna auf Eis', price: 4.5, desc: 'Italienischer Kräuterlikör auf Eis' },
    ],
  },
  {
    id: 'cocktails', title: 'Cocktails', type: 'items',
    subtitle: 'Signature & Classics',
    items: [
      { name: 'Viet Roots Mule', image: 'pdf-vr-mule', allergens: 'A', label: 'Signature', price: 8.5, desc: 'Vietnamesischer Reisschnaps, Ginger Beer, gepresster Limettensaft, Minze, Gurke, Zuckersirup' },
      { name: 'Lemongrass Mule', image: 'pdf-lemongrass', label: 'Signature', price: 8.9, desc: 'Vietnamesischer Reisschnaps, Lemongrass, gepresster Limettensaft, Ginger Ale' },
      { name: 'Vietnamese Espresso Martini', image: 'pdf-espresso-mt', label: 'Signature', price: 8.5, desc: 'Vietnamesischer Reisschnaps, vietnamesischer Espresso, Kahlúa, Kaffeebohnen' },
      { name: 'Thai Basil Smash', image: 'pdf-basil-smash', price: 8.5, desc: 'Gin, Thai-Basilikum, gepresster Limettensaft, Zuckersirup' },
      { name: 'Mojito', image: 'pdf-mojito', price: 8.5, desc: 'Havana Rum, gepresster Limettensaft, Minze, Zuckersirup, Soda' },
      { name: 'Raspberry Mojito', price: 8.9, desc: 'Havana Rum, Himbeeren, gepresster Limettensaft, Minze, Zuckersirup, Soda' },
      { name: 'Viet Roots Sunrise', image: 'pdf-vr-sunrise', price: 8.5, desc: 'Tequila, Orangensaft, Grenadinesirup' },
      { name: 'Whisky Sour', price: 8.5, desc: 'Whisky, gepresster Limettensaft, Simple Syrup' },
    ],
  },
  {
    id: 'longdrinks', title: 'Longdrinks', type: 'items',
    items: [
      { name: 'Gin Tonic', price: 7.9, desc: 'Tanqueray / Bombay Sapphire Gin, Tonic Water, Limetten', extra: 'Upgrade Hendrick’s / Gin Sul +2 €' },
      { name: 'Cuba Libre', price: 7.9, desc: 'Havana Club, Cola, Limetten' },
      { name: 'Whiskey Cola', price: 7.9, desc: 'Jack Daniel’s, Cola, Limetten' },
      { name: 'Screwdriver', price: 7.9, desc: 'Wodka, Orangensaft' },
      { name: 'Wodka Wild Berry', price: 7.9, desc: 'Wodka, Wild Berry' },
    ],
  },
  {
    id: 'shots', title: 'Shots', vi: '1… 2… 3… Uống!', type: 'items',
    subtitle: '2 cl',
    items: [
      { name: 'Lua Moi', label: '40 % vol', price: 3.5, desc: 'Traditioneller vietnamesischer Reisschnaps, klar, kräftig und aromatisch, hergestellt aus jungem Reis. Ein authentischer Shot – „Vietnam pur“.' },
      { name: 'Nep Moi', label: '30 % vol', price: 3.5, desc: 'Sanfterer, süßlicher vietnamesischer Reisschnaps aus Klebreis. Mild und angenehm im Geschmack, ideal auch für Einsteiger.' },
    ],
  },
  {
    id: 'wein', title: 'Wein', type: 'wine',
    groups: [
      {
        title: 'Weißwein', columns: ['0,2 l', 'Fl. 1 l'],
        items: [
          { name: 'Riesling', allergens: '5', origin: 'Herrenberg · Pfalz · Deutschland · 12 % vol', taste: 'Halbtrocken, fruchtig, Apfel, Zitrus', prices: [5.9, 25.9] },
          { name: 'Grauburgunder', allergens: '5', origin: 'Herrenberg · Pfalz · Deutschland · 13 % vol', taste: 'Trocken, würzig, reife Birne, Mandel', prices: [5.9, 20.9] },
          { name: 'Chardonnay', allergens: '5', origin: 'Cavazza · Veneto · Italien · 12 % vol', taste: 'Trocken, frisch, Apfel, weiße Blüten', prices: [5.9, 20.9] },
          { name: 'Sauvignon Blanc', allergens: '5', origin: 'Weingut Kitzer Dreisatz · Rheinhessen · Deutschland · 12,5 % vol', taste: 'Trocken, frisch, Zitrusfrüchte, grüne Kräuter, elegant', prices: [6.5, 22.9] },
          { name: 'Weinschorle', allergens: '5', prices: [5.5, null] },
        ],
      },
      {
        title: 'Rosé', columns: ['0,2 l', 'Fl. 1 l'],
        items: [
          { name: 'Portugieser Rosé', allergens: '5', origin: 'Vier Jahreszeiten · Pfalz · Deutschland · 12 % vol', taste: 'Trocken, frisch, rote Beeren, kräuterig', prices: [5.9, 25.9] },
        ],
      },
      {
        title: 'Rotwein', columns: ['0,2 l', 'Fl. 0,75 l'],
        items: [
          { name: 'Primitivo', allergens: '5', origin: 'Tor del Colle · Puglia · Italien · 13,5 % vol', taste: 'Trocken, vollmundig, dunkle Beeren, weich und fruchtig im Abgang', prices: [6.9, 23.9] },
          { name: 'Merlot', allergens: '5', origin: 'Cavazza · Veneto · Italien · 12 % vol', taste: 'Trocken, samtig, dunkle Früchte, mild gewürzt', prices: [6.9, 23.9] },
        ],
      },
    ],
  },
];

export const drinksNote = 'Fragen Sie uns gerne nach weiteren Spirituosen und Longdrink-Variationen.';
