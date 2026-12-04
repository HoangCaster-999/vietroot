// Bildregister – alle Fotos aus /images, nach Kategorie sortiert.
// w/h = Originalmaße (für width/height-Attribute gegen Layout-Shift).
// pos = object-position für den Bildausschnitt (wichtige Teile im Bild halten).
//
// Kategorien: tapas · vietnamese · noodles · rice · banhmi · dessert · salad · soup
// Hinweis: Für Interieur sowie für Gebratenes Eis und die Gerichte 9, 13, 14,
// 15, 32, 34, 35 liegen aktuell KEINE eigenen Fotos vor. (14/15 sind im PDF
// nur von Textfeldern überdeckt abgebildet und deshalb nicht verwendet.)

export const images = {
  nem:            { file: 'nem.webp',            w: 1600, h: 998, cat: 'tapas' },
  wantan:         { file: 'wantan.webp',         w: 1600, h: 775, cat: 'tapas' },
  goicuon:        { file: 'goicuon.webp',        w: 1600, h: 1243, cat: 'tapas' },
  gyoza:          { file: 'gyoza.webp',          w: 1340, h: 1400, cat: 'tapas' },
  tomchiencom:    { file: 'tomchiencom.webp',    w: 1340, h: 1400, cat: 'tapas' },
  bolalot:        { file: 'bolalot.webp',        w: 1340, h: 1400, cat: 'tapas' },
  gaxiensate:     { file: 'gaxiensate.webp',     w: 1340, h: 1400, cat: 'tapas' },
  baoburger:      { file: 'baoburger.webp',      w: 1340, h: 1400, cat: 'tapas' },

  supwantan:      { file: 'supwantan.webp',      w: 1600, h: 1257, cat: 'soup' },
  kokossuppe:     { file: 'kokossuppe.webp',     w: 1600, h: 750, cat: 'soup' },

  vietrootssalat: { file: 'vietrootssalat.webp', w: 1600, h: 678, cat: 'salad' },

  bunlalot:       { file: 'bunlalot.webp',       w: 1600, h: 695, cat: 'noodles' },
  bunnem:         { file: 'bunnem.webp',         w: 1260, h: 1320, cat: 'noodles' },
  phoxao:         { file: 'phoxao.webp',         w: 1260, h: 1320, cat: 'noodles' },
  udonxao:        { file: 'udonxao.webp',        w: 1260, h: 1320, cat: 'noodles' },
  bunthitnuong:   { file: 'bunthitnuong.webp',   w: 1260, h: 1320, cat: 'noodles' },
  chaca:          { file: 'chaca.webp',          w: 1260, h: 1320, cat: 'noodles' },

  phohanoi:       { file: 'phohanoi.webp',       w: 1600, h: 880, cat: 'vietnamese' },
  phodacbiet:     { file: 'phodacbiet.webp',     w: 1600, h: 838, cat: 'vietnamese', pos: '40% 50%' },
  bunbohue:       { file: 'bunbohue.webp',       w: 1600, h: 615, cat: 'vietnamese', pos: '45% 50%' },
  ramen:          { file: 'ramen.webp',          w: 1600, h: 580, cat: 'noodles' },
  phosotvang:     { file: 'phosotvang.webp',     w: 1600, h: 640, cat: 'vietnamese' },
  udoncurry:      { file: 'udoncurry.webp',      w: 1600, h: 1810, cat: 'noodles' },

  comchien:       { file: 'comchien.webp',       w: 1600, h: 1639, cat: 'rice' },
  cahoi:          { file: 'cahoi.webp',          w: 1600, h: 805, cat: 'rice', pos: '45% 55%' },
  dausot:         { file: 'dausot.webp',         w: 1600, h: 845, cat: 'rice' },
  comvit:         { file: 'comvit.webp',         w: 1600, h: 1067, cat: 'rice' },
  bokho:          { file: 'bokho.webp',          w: 1600, h: 1317, cat: 'rice' },

  banhmiga:       { file: 'banhmiga.webp',       w: 1520, h: 920, cat: 'banhmi' },
  banhmixaxiu:    { file: 'banhmixaxiu.webp',    w: 1520, h: 920, cat: 'banhmi' },
  banhmicha:      { file: 'banhmicha.webp',      w: 1520, h: 920, cat: 'banhmi' },
  banhmithapcam:  { file: 'banhmithapcam.webp',  w: 1520, h: 912, cat: 'banhmi' },
  banhmibo:       { file: 'banhmibo.webp',       w: 1500, h: 920, cat: 'banhmi' },
  banhmitofu:     { file: 'banhmitofu.webp',     w: 1500, h: 916, cat: 'banhmi' },
  banhmichao:     { file: 'banhmichao.webp',     w: 1600, h: 1729, cat: 'banhmi' },

  banhchuoi:      { file: 'banhchuoi.webp',      w: 1600, h: 1015, cat: 'dessert' },
  mochi:          { file: 'mochi.webp',          w: 1600, h: 895, cat: 'dessert' },

  // ── Echte Fotos aus dem Restaurant (Social Media, 12/2026)
  'foto-wantan':      { file: 'foto-wantan.webp',      w: 1179, h: 788, cat: 'tapas' },
  'foto-phodacbiet':  { file: 'foto-phodacbiet.webp',  w: 1024, h: 682, cat: 'vietnamese' },
  'foto-phoxao':      { file: 'foto-phoxao.webp',      w: 1179, h: 788, cat: 'noodles' },
  'foto-wokgericht':  { file: 'foto-wokgericht.webp',  w: 1179, h: 776, cat: 'rice' },  // Gericht noch unbekannt

  // Original-Plakat des Happy-Hour-Popups der bisherigen Website (Webcake/Pancake)
  'happy-hour':       { file: 'happy-hour.webp',       w: 1067, h: 1600, cat: 'promo' },

  // ── Aus der PDF-Speisekarte ausgeschnitten (Menü-Vietroots-f1.pdf) ──────
  // Offizielles Logo (ovales Emblem) – og:image der bisherigen Website, außen transparent
  'logo-circle':      { file: 'logo-circle.webp',      w: 801, h: 863, cat: 'brand' },
  'logo-circle-sm':   { file: 'logo-circle-sm.webp',   w: 223, h: 240, cat: 'brand' },
  // Logo vom Deckblatt (S. 1), freigestellt (transparent)
  'logo-brown':       { file: 'logo-brown.webp',       w: 320, h: 360, cat: 'brand' },
  'logo-brown-sm':    { file: 'logo-brown-sm.webp',    w: 177, h: 150, cat: 'brand' },
  'logo-cream':       { file: 'logo-cream.webp',       w: 320, h: 360, cat: 'brand' },
  'logo-roots':       { file: 'logo-roots.webp',       w: 815, h: 397, cat: 'brand' },
  favicon:            { file: 'favicon.webp',          w: 256, h: 256, cat: 'brand' },
  // Gitter-Ornament vom Rand der Getränkekarte (S. 19)
  lattice:            { file: 'lattice.webp',          w: 380, h: 1640, cat: 'brand' },
  // Hero (volle Breite) – große, freie Fotos aus der Karte, auf 1920 px skaliert
  'hero-salat':       { file: 'hero-salat.webp',       w: 2400, h: 1410, cat: 'hero', pos: '45% 85%' },
  'hero-dessert':     { file: 'hero-dessert.webp',     w: 2400, h: 1010, cat: 'hero', pos: '32% 50%' },
  'hero-pho':         { file: 'hero-pho.webp',         w: 2400, h: 1007, cat: 'hero', pos: '30% 50%' },
  // Ovale Kategorie-Köpfe (707:520): ganzes Gericht, Rand unscharf ausgeblendet
  'cover-tapas':       { file: 'cover-tapas.webp',       w: 1414, h: 1040, cat: 'cover' },
  'cover-salat':       { file: 'cover-salat.webp',       w: 1414, h: 1040, cat: 'cover' },
  'cover-nudelsuppen': { file: 'cover-nudelsuppen.webp', w: 1414, h: 1040, cat: 'cover' },
  'cover-desserts':    { file: 'cover-desserts.webp',    w: 1414, h: 1040, cat: 'cover' },
  'cover-banhmy':      { file: 'cover-banhmy.webp',      w: 1414, h: 1040, cat: 'cover' },
  // Stimmungsbilder (S. 3)
  // Bildleiste unten auf S. 3: Bún Bò Huế, Bao, Tôm Chiên Cốm, Satéspieße, Gỏi Cuốn, Bánh Chuối + Drinks (Real-ESRGAN x4)
  'pdf-spread':       { file: 'pdf-spread.webp',       w: 1920, h: 502, cat: 'mood' },
  'pdf-pho-spoons':   { file: 'pdf-pho-spoons.webp',   w: 972, h: 408, cat: 'mood', pos: '35% 50%' },
  'pdf-lanterns':     { file: 'pdf-lanterns.webp',     w: 972, h: 433, cat: 'mood' },
  'pdf-street':       { file: 'pdf-street.webp',       w: 610, h: 428, cat: 'mood' },
  // Getränke (S. 18–21) – jedes Foto gehört genau zu dem Getränk im Namen
  'pdf-coffee-phin':  { file: 'pdf-coffee-phin.webp',  w: 295, h: 435, cat: 'drink' },
  'pdf-tea':          { file: 'pdf-tea.webp',          w: 560, h: 605, cat: 'drink' },
  'pdf-chanh-da':     { file: 'pdf-chanh-da.webp',     w: 225, h: 350, cat: 'drink' },
  'pdf-me-da':        { file: 'pdf-me-da.webp',        w: 225, h: 350, cat: 'drink' },
  'pdf-chanh-leo':    { file: 'pdf-chanh-leo.webp',    w: 225, h: 350, cat: 'drink' },
  'pdf-wild-berry':   { file: 'pdf-wild-berry.webp',   w: 225, h: 350, cat: 'drink' },
  'pdf-citrus-aloe':  { file: 'pdf-citrus-aloe.webp',  w: 225, h: 350, cat: 'drink' },
  'pdf-mango-lassi':  { file: 'pdf-mango-lassi.webp',  w: 225, h: 350, cat: 'drink' },
  'pdf-lila-dream':   { file: 'pdf-lila-dream.webp',   w: 225, h: 345, cat: 'drink' },
  'pdf-tra-dao':      { file: 'pdf-tra-dao.webp',      w: 225, h: 345, cat: 'drink' },
  'pdf-ginger-spark': { file: 'pdf-ginger-spark.webp', w: 225, h: 345, cat: 'drink' },
  'pdf-aperol':       { file: 'pdf-aperol.webp',       w: 220, h: 455, cat: 'drink' },
  'pdf-aperol-mara':  { file: 'pdf-aperol-mara.webp',  w: 220, h: 455, cat: 'drink' },
  'pdf-hugo':         { file: 'pdf-hugo.webp',         w: 195, h: 430, cat: 'drink' },
  'pdf-lillet':       { file: 'pdf-lillet.webp',       w: 200, h: 405, cat: 'drink' },
  'pdf-sarti':        { file: 'pdf-sarti.webp',        w: 165, h: 400, cat: 'drink' },
  'pdf-vr-mule':      { file: 'pdf-vr-mule.webp',      w: 155, h: 367, cat: 'drink' },
  'pdf-basil-smash':  { file: 'pdf-basil-smash.webp',  w: 185, h: 260, cat: 'drink' },
  'pdf-lemongrass':   { file: 'pdf-lemongrass.webp',   w: 164, h: 360, cat: 'drink' },
  'pdf-mojito':       { file: 'pdf-mojito.webp',       w: 160, h: 355, cat: 'drink' },
  'pdf-espresso-mt':  { file: 'pdf-espresso-mt.webp',  w: 450, h: 690, cat: 'drink' },
  'pdf-vr-sunrise':   { file: 'pdf-vr-sunrise.webp',   w: 205, h: 365, cat: 'drink' },
};
