// Inhalte der Startseite – Aufbau und Texte folgen der bisherigen Website
// (vietrootsasianfusion.de). Gerichte verweisen per Nummer auf menu.mjs:
// Name, Beschreibung und Foto kommen von dort, nichts wird doppelt gepflegt.

// Hero-Slider (3 Folien wie bisher). Bildschlüssel aus images.mjs.
// Fotos aus der PDF-Karte (S. 3) bzw. /images.
export const slides = [
  { title: 'Homemade Asian Food', image: 'hero-salat', alt: 'VietRoots Salat mit gegrilltem Lachs, Mango und Maracuja-Sauce' },
  { title: 'Lieferservice', image: 'hero-pho', alt: 'Phở mit Rinderrippchen, Fleischbällchen und Würzsaucen' },
  { title: 'Viet Roots – Lange Reihe', image: 'hero-dessert', alt: 'Banh Chuoi – Klebreis mit Banane und Kokosmilch, Laterne im Hintergrund' },
];

export const welcome = {
  title: 'Modern, Asian Fusion',
  text: 'Die Aromenvielfalt, Frische und Leichtigkeit der vietnamesischen Küche ist legendär. Ob als Mittagstisch oder komplettes Abendmenü: Wir haben die besten Gerichte für Sie zusammengestellt. Gern liefern wir Ihnen Ihre fernöstlichen Köstlichkeiten auch direkt nach Hause.',
};

// Hinweis aus dem bisherigen ersten Feature-Block
export const lunchNote =
  'Zu jedem Mittagstisch-Hauptgericht erhalten Sie ein Getränk (0,3 l) gratis dazu – ob Softdrink, Wasser oder eine erfrischende Saftschorle!';

// Feature-Blöcke (Text/Bild im Wechsel). Ersetzen die Gerichte der alten Karte
// (Chicken Bowl, Flam-Seared Duck, Dragonfire Salt Prawns – nicht mehr im Angebot).
export const features = [
  { ref: '23', note: true },
  { ref: '24' },
  { ref: '29', sub: 'Lachs mit Tomatensauce' },
];
// Die Features werden zwischen Block 1 und 2 durch diesen Abschnitt getrennt:
export const delivery = {
  title: 'Homemade Asian Food nach Hause',
  text: welcome.text,
};

// Hero: Headline steht auf den Folien, dazu ein kurzer Einleitungssatz.
export const heroLead = 'Vietnamesische Küche, frisch und hausgemacht – mitten in Hamburg St. Georg.';

// Popup „Happy Hour“ (Inhalt des bisherigen Aktions-Popups).
// active: false blendet das Popup komplett aus.
export const happyHour = {
  active: true,
  title: 'Happy Hour',
  time: ['15:00', '19:30'],
  tagline: 'Mehr Geschmack – weniger zahlen!',
  offer: '2 Cocktails = 15 €',
  points: ['Frisch gemixt', 'Perfekt für den Feierabend'],
  cta: 'Come in now!',
  // Original-Plakat der bisherigen Website (Text steht im Bild; obige Texte = Alt-Text)
  image: 'happy-hour',
  link: '/getraenke/#cocktails',
};

// Bildergalerie „Aus unserer Küche“ (vor der Speisekarte). Gerichte per Nummer
// aus menu.mjs – Foto, Name und Preis kommen von dort. Reihenfolge = Layout:
// 1. großes Bild, 2.–5. kleine Bilder, 6.–7. breite Bilder.
export const gallery = {
  title: 'Aus unserer Küche',
  text: 'Frisch zubereitet, liebevoll angerichtet – ein kleiner Vorgeschmack auf unsere Speisekarte.',
  refs: ['18', '2', '5', '3', 'B7', '16', '31'],
  // Breites Foto aus der PDF-Karte über der Speisekarte
  spread: { image: 'pdf-spread', alt: 'Bún Bò Huế, Bao Burger, Tôm Chiên Cốm, Satéspieße, Gỏi Cuốn, Bánh Chuối und Cocktails von Viet Roots' },
};
