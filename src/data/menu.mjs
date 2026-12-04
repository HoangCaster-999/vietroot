// SPEISEKARTE – Quelle: „Menü-Vietroots-f1.pdf“ (Stand 26.11.2026).
// Namen, Nummern, Preise, Allergene und Beschreibungen exakt nach PDF
// (nur offensichtliche Tippfehler korrigiert, z. B. „Char-Sin“ → „Char-Siu“).
//
// Felder je Gericht:
//   no        Nummer laut Karte (String, z. B. '23' oder 'B1')
//   name      Name laut Karte
//   vi        optional: vietnamesische Schreibweise mit Diakritika
//   allergens Allergene/Zusatzstoffe laut Karte (z. B. 'A,B,4')
//   pieces    Stückzahl
//   flags     'spicy' (leicht scharf), 'veg' (vegetarisch), 'lukewarm' (lauwarm), 'new'
//   label     Zusatz laut Karte (z. B. 'Hanoier Klassiker')
//   desc      Beschreibung (deutsch)
//   options   Wahlmöglichkeiten [{ name, allergens?, veg?, price? }]
//   price     Preis in Euro (Zahl) – null = kein Preis bekannt, wird NICHT angezeigt
//   image     Schlüssel aus images.mjs (optional)
//
// Kategorie-Felder: id (= URL /speisekarte/<id>/), title, vi, subtitle,
//   intro (Einleitungstext im Seitenkopf – Texte der bisherigen Website),
//   cover (Bildschlüssel für das ovale Kopfbild), published (false = ausgeblendet),
//   page (optional: eigene URL statt /speisekarte/<id>/), layout ('photo' = Fotokarten)

// Wiederkehrende Wahlmöglichkeiten (einmal definiert, mehrfach genutzt)
const tofu = { name: 'Tofu', allergens: 'F', veg: true };
const chickenFriedCrispy = { name: 'gebratenes o. knuspriges Hähnchenbrustfilet' };
const beef = { name: 'Rindfleisch' };
const prawns = { name: 'Garnelen', allergens: 'B' };
const crispyDuck = { name: 'knusprige Ente', allergens: 'A' };

export const menu = [
  // ───────────────────────────────────────────── MITTAGSTISCH
  // Wartet auf das offizielle Mittagsmenü des Kunden. Sobald Gerichte
  // eingetragen sind und published auf true steht, erscheint die Kategorie
  // automatisch als erste in Speisekarte, Navigation und Startseite.
  {
    id: 'mittagstisch',
    title: 'Mittagstisch',
    vi: 'Cơm trưa',
    subtitle: 'Montag – Freitag, 11:30 – 15:00 Uhr',
    note: 'Zu jedem Mittagstisch-Hauptgericht erhalten Sie ein Getränk (0,3 l) gratis dazu – ob Softdrink, Wasser oder eine erfrischende Saftschorle!',
    intro: 'Wechselndes Mittagsmenü – ideal für Ihre Mittagspause! Von Montag bis Freitag, 11:30 – 15:00 Uhr.',
    cover: 'foto-wokgericht',
    published: false,
    items: [],
  },

  // ───────────────────────────────────────────── TAPAS
  {
    id: 'tapas',
    title: 'Tapas',
    vi: 'Món khai vị',
    subtitle: 'hausgemacht',
    intro: 'Mit Liebe hausgemacht: Genießen Sie unsere Auswahl an vietnamesischen Tapas, täglich frisch für Sie zubereitet.',
    cover: 'cover-tapas',
    items: [
      {
        no: '1', name: 'Nem Hanoi – Spring Rolls', allergens: 'B,D,F,4', pieces: 2, price: 6.5, image: 'nem',
        desc: 'Knusprige Frühlingsrollen nach Hanoi-Art, dazu hausgemachtes Limetten-Chili-Dressing. Wahlweise mit:',
        options: [{ name: 'herzhafter Fleischfüllung' }, { name: 'vegetarischer Füllung', veg: true }],
      },
      {
        no: '2', name: 'Wantan Chien', allergens: 'A,B', pieces: 4, price: 6.5, image: 'foto-wantan',
        desc: 'Knusprig frittierte Teigtaschen, gefüllt mit würzig abgeschmecktem Hähnchenfleisch und fein gehackten Garnelen. Knusprig, saftig und aromatisch. Dazu Süß-Sauer-Sauce.',
      },
      {
        no: '3', name: 'Goi Cuon – Summer Rolls', allergens: 'D,F', pieces: 2, price: 6.5, image: 'goicuon',
        desc: 'Frische Reispapierrollen, gefüllt mit feinen Reisnudeln, frischen Kräutern, knackiger Gurke, fruchtiger Mango und eingelegtem Rettich, dazu Chili-Limetten-Dressing. Frisch, knackig und wunderbar ausgewogen. Wahlweise mit:',
        options: [{ name: 'Garnelen und zartem Char-Siu-Schweinefleisch' }, { name: 'Tofu (vegetarisch / vegan auf Wunsch)', veg: true }],
      },
      {
        no: '4', name: 'Gyoza', allergens: 'A,F,4', pieces: 5, price: 6.5, image: 'gyoza',
        desc: 'Gedämpfte Teigtaschen mit hausgemachter Teriyaki-Sauce. Zart, saftig und fein würzig. Wahlweise mit:',
        options: [{ name: 'zartem Hähnchenfleisch' }, { name: 'würziger Gemüsefüllung', veg: true }],
      },
      {
        no: '5', name: 'Tom Chien Com', allergens: 'A,B,G', pieces: 2, price: 6.9, image: 'tomchiencom',
        desc: '2 große Black-Tiger-Garnelen in einer luftig knusprigen Panade aus grünem jungem Reis, serviert mit unserer hausgemachten Chili-Mayonnaise. Außen herrlich kross, innen zart und saftig.',
      },
      {
        no: '6', name: 'Bo La Lot', allergens: '4', pieces: 4, price: 6.5, image: 'bolalot',
        desc: 'Aromatische Betelblätter, gefüllt mit einer saftigen Mischung aus Rind, Schweinefleisch und Garnelen. Gegrillt und abgerundet mit Chili-Limetten-Dressing. Rauchig, zart und voller Aroma.',
      },
      {
        no: '7', name: 'Ga Xien Sate', allergens: 'E,4', pieces: 2, price: 6.5, image: 'gaxiensate',
        desc: '2 gegrillte Hähnchenbrustspieße mit Limettenblättern & Zitronengras, dazu cremige Erdnusssauce. Saftig, würzig und vollmundig.',
      },
      {
        no: '8', name: 'Bao Burger', allergens: 'A,G,4', price: 5.5, image: 'baoburger',
        desc: 'Gedämpfte Bao Buns, gefüllt mit frischem Salat, fein eingelegtem Rettich, Röstzwiebeln und unserer hausgemachten Mayonnaise.',
        options: [{ name: 'zartem Char-Siu-Schweinefleisch' }, { name: 'Tofu', veg: true }],
      },
      {
        no: '9', name: 'Edamame', allergens: 'F', flags: ['veg'], price: 5.9,
        desc: 'Junge Sojabohnen, gedünstet mit Meersalz.',
      },
    ],
  },

  // ───────────────────────────────────────────── SÚP
  {
    id: 'suppen',
    title: 'Súp',
    vi: 'Súp',
    subtitle: 'Suppen',
    intro: 'Ein echter Seelenwärmer: Unsere heißen Suppen sind perfekt für jede Jahreszeit.',
    cover: 'supwantan',
    items: [
      {
        no: '10', name: 'Sup Wantan', allergens: 'A,B,4', pieces: 3, price: 6.5, image: 'supwantan',
        desc: 'Chinakohl, Pak Choi, Sojasprossen, Wantan gefüllt mit Hähnchen & Garnelen, Brühe aus Hähnchen.',
      },
      {
        no: '11', name: 'Kokossuppe – Coconut Soup', allergens: 'G,4', flags: ['spicy'], price: 5.9, image: 'kokossuppe',
        desc: 'Kokosmilch, Karotten, Chinakohl, Brokkoli, Bohnen, Paprika, wahlweise mit:',
        options: [{ name: 'Hähnchenbrustfilet' }, { name: 'Tofu', veg: true }],
      },
    ],
  },

  // ───────────────────────────────────────────── SALAT
  {
    id: 'salat',
    title: 'Salat',
    vi: 'Gỏi',
    subtitle: 'mit hausgemachter Soße',
    intro: 'Die perfekte Balance: Unsere Salate bestechen durch das harmonische Zusammenspiel von süß, sauer, salzig und einer leichten Schärfe.',
    cover: 'cover-salat',
    items: [
      {
        no: '12', name: 'VietRoots Salat', allergens: 'E', price: 7.5, image: 'vietrootssalat',
        desc: 'Mix-Salat, Gurke, Mango, Koriander, Erdnüsse, dazu hausgemachte Maracuja-Sauce.',
        options: [{ name: 'gegrillter Lachs' }, { name: 'gegrilltes Hähnchen' }, { ...tofu }],
      },
      {
        no: '13', name: 'Green Papaya Salat', allergens: 'E', price: 7.9,
        desc: 'Frische grüne Papaya mit süß-sauer-scharfem Dressing. Knackig, leicht und aromatisch.',
        options: [{ name: 'gebratenes Rindfleisch' }, { name: 'gegrilltes Hähnchen' }, { name: 'gebratener Tofu', allergens: 'F', veg: true }],
      },
    ],
  },

  // ───────────────────────────────────────────── NUDELGERICHTE
  {
    id: 'nudelgerichte',
    title: 'Nudelgerichte',
    vi: 'Bún · Phở · Udon',
    subtitle: 'Reisnudeln, Bandnudeln & Udon',
    intro: 'Aromatisch und deftig: Unsere Wok-Nudelgerichte überzeugen durch Röstaromen und frische Zutaten.',
    cover: 'bunthitnuong',
    items: [
      {
        no: '14', name: 'Bun Tron', allergens: 'F,E,4', flags: ['lukewarm'], price: 16.9,
        desc: 'Frische Reisnudeln auf gemischtem Salat mit knackiger Gurke, fruchtiger Mango, eingelegtem Rettich, frischen Kräutern, Röstzwiebeln und Erdnüssen, serviert mit Chili-Limetten-Dressing. Leicht, aromatisch und vielfältig.',
        options: [{ name: 'Rindfleisch' }, { name: 'Hähnchenbrustfilet' }, { name: 'Tofu', allergens: 'F' }],
      },
      {
        no: '15', name: 'Pho Tron', allergens: 'F,E,4', flags: ['lukewarm'], price: 16.9,
        desc: 'Zarte, frische Reisbandnudeln kombiniert mit gemischtem Salat, Gurke, Mango, eingelegtem Rettich, frischen Kräutern, Röstzwiebeln und Erdnüssen – veredelt mit unserer hauseigenen VietRoots-Teriyaki-Sauce.',
        options: [{ name: 'Char-Siu-Schweinefleisch' }, { name: 'knusprige Ente' }, { name: 'Tofu', allergens: 'F' }],
      },
      {
        no: '16', name: 'Bun La Lot', allergens: 'D,F,4', flags: ['lukewarm'], price: 16.9, image: 'bunlalot',
        desc: 'Frische Reisnudeln mit gegrillten Betelblatt-Röllchen (gefüllt mit Rindfleisch, Schweinefleisch und Garnelen), dazu Mix-Salat, Mango, Gurke, eingelegter Rettich, frische Kräuter, Röstzwiebeln und Erdnüsse. Aromatisch, knackig und saftig.',
      },
      {
        no: '17', name: 'Bun Nem Ha Noi', allergens: 'F,E,4', flags: ['lukewarm'], price: 16.9, image: 'bunnem',
        desc: 'Reisnudeln, Frühlingsrollen, Mix-Salat, Mango, Gurke, eingelegter Rettich, frische Kräuter, Erdnüsse, geröstete Zwiebeln, dazu Chili-Limetten-Dressing. Wahlweise mit:',
        options: [{ name: 'herzhafter Fleischfüllung', allergens: 'C,F' }, { name: 'vegetarischer Füllung', allergens: 'F', veg: true }],
      },
      {
        no: '18', name: 'Pho Xao Ha Noi', allergens: 'C,F,4', price: 17.9, image: 'foto-phoxao',
        desc: 'Gebratene Reisbandnudeln, Ei, Karotten, Chinakohl, Pak Choi, Sojasprossen, Röstzwiebeln, verfeinert mit Viet Roots hausgemachter Teriyaki-Sauce. Saftig, knackig und ausgewogen. Wahlweise mit:',
        options: [{ ...tofu }, chickenFriedCrispy, beef, prawns, crispyDuck],
      },
      {
        no: '19', name: 'Udon Xao', allergens: 'A,C,F,4', price: 17.9, image: 'udonxao',
        desc: 'Japanische Udon-Nudeln, gebraten mit Chinakohl, Karotten und Sojasprossen, verfeinert mit Viet Roots hausgemachter Teriyaki-Sauce. Herzhaft, bissfest und fein würzig. Wahlweise mit:',
        options: [{ ...tofu }, chickenFriedCrispy, beef, prawns, crispyDuck],
      },
      {
        no: '20', name: 'Bun Thit Nuong', allergens: 'F,E,4', flags: ['lukewarm'], price: 17.9, image: 'bunthitnuong',
        desc: 'Saftig gegrillter Schweinebauch und 2 würzige Betelblatt-Röllchen, kombiniert mit frischen Reisnudeln, knackigem Salat und aromatischen Kräutern, dazu unser Chili-Limetten-Dressing. Rauchig, frisch und voller Aroma.',
      },
      {
        no: '21', name: 'Cha Ca La Vong', allergens: 'A,C,E,F,4', flags: ['lukewarm'], price: 17.9, image: 'chaca',
        desc: 'Zartes Fischfilet, fein mariniert mit Kurkuma und Galgant, goldbraun gebraten mit duftendem Dill und Frühlingszwiebeln, kombiniert mit Reisnudeln, frischen Kräutern und gerösteten Erdnüssen. Ein traditioneller Klassiker voller Aroma.',
      },
    ],
  },

  // ───────────────────────────────────────────── NUDELSUPPEN
  {
    id: 'nudelsuppen',
    title: 'Nudelsuppen',
    vi: 'Phở · Bún · Ramen',
    subtitle: 'Lange gekochte Brühen, frische Kräuter',
    intro: 'Würzig & aromatisch: Reisnudelsuppe nach Zentral-Vietnam-Art mit Zitronengras-Note.',
    cover: 'cover-nudelsuppen',
    items: [
      {
        no: '22', name: 'Pho Ha Noi', allergens: '4', price: 16.9, image: 'phohanoi',
        desc: 'Aromatische, lange gekochte Brühe mit Ingwer, Sternanis, Reisbandnudeln, frischen Kräutern und Limette. Fein, wärmend und voller Tiefe. Wahlweise mit:',
        options: [{ name: 'Tofu', allergens: 'F' }, { name: 'zartem Hähnchenbrustfilet' }, { name: 'zartem Rindfleisch' }],
      },
      {
        no: '23', name: 'Pho Dac Biet', vi: 'Phở Đặc Biệt', allergens: 'A,4', label: 'Spezial', price: 19.9, image: 'foto-phodacbiet',
        desc: 'Unsere Spezial-Phở mit aromatischer Rinderbrühe, Reisbandnudeln, zarten Rinderrippchen, Rindfleischbällchen, gekochtem Rindfleisch, frischen Kräutern und Limette. Kräftig, wärmend und besonders reichhaltig.',
      },
      {
        no: '24', name: 'Bun Bo Hue', vi: 'Bún Bò Huế', allergens: 'A,4', flags: ['spicy'], price: 18.9, image: 'bunbohue',
        desc: 'Würzige Reisnudelsuppe aus Zentralvietnam. Aromatisch-würzige Brühe mit Zitronengras, vietnamesischer Wurst, zartem Fleisch von der Schweinshaxe, gekochtem Rindfleisch und zarten Rinderrippchen, serviert mit frischen Kräutern und Limette. Kräftig, wärmend und angenehm würzig.',
      },
      {
        no: '25', name: 'Ramen Saigon', allergens: 'A,4', price: 17.9, image: 'ramen',
        desc: 'Japanisch trifft auf Saigon-Style: Elastische japanische Ramennudeln in einer aromatischen, leicht säuerlichen und cremigen Hühnerbrühe – dazu knackiger Pak Choi, Chinakohl, Karotten, Paprika und frische Kräuter. Samtig, frisch und ausgewogen.',
        options: [{ ...tofu }, chickenFriedCrispy, beef, crispyDuck],
      },
      {
        no: '26', name: 'Pho Sot Vang', allergens: 'A,4', label: 'Hanoier Klassiker', price: 17.9, image: 'phosotvang',
        desc: 'Zarte Reisbandnudeln, serviert mit langsam geschmortem Rindfleisch in einer samtigen, würzigen Rotweinsauce mit Zimt und Sternanis, verfeinert mit frischen Kräutern und Frühlingszwiebeln. Kräftig, samtig und voller Aroma.',
      },
      {
        no: '27', name: 'Udon Curry', allergens: 'A,G,F,4', flags: ['spicy'], price: 17.9, image: 'udoncurry',
        desc: 'Herrlich elastische japanische Udon-Nudeln in einer samtigen Sauce aus roter Thai-Currypaste und reichhaltiger Kokosmilch, verfeinert mit knackigem Gemüse. Wärmend, cremig und harmonisch scharf.',
        options: [{ ...tofu }, chickenFriedCrispy, beef, crispyDuck],
      },
    ],
  },

  // ───────────────────────────────────────────── REISGERICHTE
  {
    id: 'reisgerichte',
    title: 'Reisgerichte',
    vi: 'Cơm',
    subtitle: 'mit Jasmin- oder Duftreis',
    intro: 'Wok-Klassiker: Unser gebratener Reis besticht durch feine Röstaromen und frische Zutaten.',
    cover: 'comchien',
    items: [
      {
        no: '28', name: 'Com Chien Sai Gon', allergens: 'C,F,4', price: 17.9, image: 'comchien',
        desc: 'Gebratener Jasminreis, Ei, Mais, Karotten, Erbsen, Sojasprossen und Röstzwiebeln. Herzhaft, knackig und ausgewogen.',
        options: [{ ...tofu }, chickenFriedCrispy, prawns, crispyDuck],
      },
      {
        no: '29', name: 'Ca Hoi Sot Ca Chua', vi: 'Cá Hồi Sốt Cà Chua', allergens: 'A,D', price: 19.9, image: 'cahoi',
        desc: 'Saftig gebratenes Lachsfilet, serviert in einer hausgemachten Sauce aus sonnengereiften Tomaten, feinen Karotten und Paprika, veredelt mit duftendem Dill und Frühlingszwiebeln.',
      },
      {
        no: '30', name: 'Dau Sot Ca Chua', allergens: 'A,F', price: 17.9, image: 'dausot',
        desc: 'Gebratener Tofu in frischer Tomatensauce mit Karotten, Paprika und Frühlingszwiebeln. Leicht, frisch und aromatisch.',
      },
      {
        no: '31', name: 'Com Vit Nuong', allergens: 'F,4', price: 19.9, image: 'comvit',
        desc: 'Gegrillte Barbarie-Entenbrust, Mix-Salat, hausgemachte Teriyaki-Sauce, dazu Duftreis.',
      },
      {
        no: '32', name: 'Com Ga Nuong', allergens: 'F,4', price: 18.9,
        desc: 'Gegrilltes Hähnchenbrustfilet, Mix-Salat, hausgemachte Teriyaki-Sauce, dazu Duftreis.',
      },
      {
        no: '33', name: 'Bo Kho', allergens: '4', price: 18.9, image: 'bokho',
        desc: 'Langsam geschmortes, butterzartes Rindfleisch mit süßen Karotten und Kartoffeln in einer samtigen Gewürzsauce aus frischem Zitronengras, Zimt und Sternanis – begleitet von duftendem Jasminreis. Kräftig, fein würzig und voller Aroma.',
      },
      {
        no: '34', name: 'Rotes Curry', allergens: 'G,F,4', flags: ['spicy'], price: 17.9,
        desc: 'Samtige Sauce aus roter Thai-Currypaste und Kokosmilch, verfeinert mit knackigem Gemüse und duftendem Thai-Basilikum, serviert mit Duftreis. Wahlweise mit:',
        options: [{ ...tofu }, { ...chickenFriedCrispy, allergens: 'A' }, prawns, crispyDuck],
      },
      {
        no: '35', name: 'Erdnuss Sauce', allergens: 'E,G,F,4', label: 'hausgemacht', price: 17.9,
        desc: 'Hausgemachte Erdnusssauce auf Kokosmilchbasis mit gerösteten Erdnüssen – samtig, nussig und herrlich ausgewogen. Wahlweise mit:',
        options: [{ ...tofu }, { ...chickenFriedCrispy, allergens: 'A' }, prawns, crispyDuck],
      },
    ],
  },

  // ───────────────────────────────────────────── BÁNH MỲ
  {
    id: 'banh-my',
    page: '/banh-my/',   // eigene Seite (Navigation „Bánh Mỳ“) statt /speisekarte/banh-my/
    layout: 'photo',     // Fotokarten statt Liste
    title: 'Bánh Mỳ',
    vi: 'Vietnamese Sandwich',
    subtitle: 'Knuspriges Saigon-Baguette, frisch belegt',
    intro: 'Knuspriges Sài-Gòn-Baguette, frisch belegt – mit Paté, eingelegtem Gemüse, Kräutern und hausgemachter Viet Roots Mayo-Soße.',
    cover: 'cover-banhmy',
    items: [
      {
        no: 'B1', name: 'Bánh Mỳ Gà', price: 8.9, image: 'banhmiga',
        desc: 'Sài Gòn Baguette mit einer Füllung aus: Gurkenstreifen, eingelegtem Rettich & Karotten, Koriander, Chili, Frühlingszwiebeln und Crispy Chicken, Paté, Viet Roots Mayo-Soße.',
      },
      {
        no: 'B2', name: 'Bánh Mỳ Xá Xíu', price: 9.9, image: 'banhmixaxiu',
        desc: 'Sài Gòn Baguette mit einer Füllung aus: Gurkenstreifen, eingelegtem Rettich & Karotten, Koriander, Chili, Frühlingszwiebeln und Char-Siu-Schweinefleisch, Paté, Viet Roots Mayo-Soße.',
      },
      {
        no: 'B3', name: 'Bánh Mỳ Chả', price: 8.9, image: 'banhmicha',
        desc: 'Sài Gòn Baguette mit einer Füllung aus: Gurkenstreifen, eingelegtem Rettich & Karotten, Koriander, Chili, Frühlingszwiebeln und Zimtfleischwurst, Paté, Viet Roots Mayo-Soße.',
      },
      {
        no: 'B4', name: 'Bánh Mỳ Thập Cẩm', price: 11.9, image: 'banhmithapcam',
        desc: 'Sài Gòn Baguette mit einer Füllung aus: Gurkenstreifen, eingelegtem Rettich & Karotten, Koriander, Chili, Frühlingszwiebeln, Char Siu und vietnamesischer Zimtfleischwurst, Paté, Viet Roots Mayo-Soße.',
      },
      {
        no: 'B5', name: 'Bánh Mỳ Bò Phô Mai', price: 11.9, image: 'banhmibo',
        desc: 'Knuspriges vietnamesisches Baguette, gefüllt mit saftig gebratenem Rindfleisch, geschmolzenem Käse, frischem Salat, Gurken und Zwiebeln, verfeinert mit Mayonnaise und würziger Sauce. Eine perfekte Kombination aus herzhaftem Fleisch, cremigem Käse und frischem Gemüse.',
      },
      {
        no: 'B6', name: 'Bánh Mỳ Tofu', flags: ['veg'], price: 8.9, image: 'banhmitofu',
        desc: 'Ein vietnamesisches Baguette-Sandwich mit gebratenem Tofu, frischem Gemüse und Kräutern. Die vegetarische Variante des traditionellen Bánh Mỳ.',
      },
      {
        no: 'B7', name: 'Bánh Mỳ Chảo', label: 'Hanoier Pfannen-Spezialität', price: 16.9, image: 'banhmichao',
        desc: 'Heiß in der Pfanne servierte Tomatensauce mit Rindfleisch, Spiegelei, Paté, Fleischbällchen, süß-würziger Wurst, Würstchen, eingelegtem Rettich und Kräutern, serviert mit warmem, knusprigem vietnamesischem Baguette.',
      },
    ],
  },

  // ───────────────────────────────────────────── DESSERTS
  {
    id: 'desserts',
    title: 'Desserts',
    vi: 'Tráng miệng',
    subtitle: 'Süßer Abschluss',
    intro: 'Ein feines Dessert mit harmonischen Aromen und zarter Süße – ein perfekter Abschluss jedes Menüs.',
    cover: 'cover-desserts',
    items: [
      {
        no: '36', name: 'Banh Chuoi', allergens: 'A,G,E', price: 4.5, image: 'banhchuoi',
        desc: 'Gedämpfter Klebreis mit süßer Bananen-Füllung, cremiger Kokosmilch und gerösteten Erdnüssen.',
      },
      {
        no: '37', name: 'Mochi Eis', allergens: 'G', price: null, image: 'mochi',
        desc: 'Mochi-Eis aus Japan in verschiedenen Geschmacksrichtungen: Kokos – Mango – Erdbeer – Schoko.',
        options: [{ name: '1 Stück', price: 2.5 }, { name: '3 Stück', price: 6.9 }],
      },
      {
        // Neu auf Kundenwunsch. Nummer, Preis, Beschreibung und Foto stehen
        // noch nicht in der Karte → bleiben leer, bis der Kunde sie liefert.
        no: null, name: 'Gebratenes Eis', vi: 'Kem chiên', flags: ['new'], price: null, image: null,
        desc: null,
      },
    ],
  },
];

export const legend = {
  flags: {
    spicy: 'leicht scharf',
    veg: 'vegetarisch',
    lukewarm: 'lauwarm',
    new: 'Neu',
  },
  allergens: {
    A: 'Glutenhaltiges Getreide (Weizen, Roggen, Gerste, Hafer, Dinkel, Kamut)',
    B: 'Krebstiere (z. B. Garnelen, Krabben, Hummer)',
    C: 'Eier',
    D: 'Fisch',
    E: 'Erdnüsse',
    F: 'Soja',
    G: 'Milch (inkl. Laktose)',
    H: 'Schalenfrüchte (z. B. Mandeln, Haselnüsse, Walnüsse, Cashews)',
    I: 'Sellerie',
    J: 'Senf',
    K: 'Sesam',
    L: 'Schwefeldioxid und Sulfite',
    M: 'Lupinen',
    N: 'Weichtiere (z. B. Muscheln, Tintenfisch)',
  },
  additives: {
    1: 'mit Farbstoff',
    2: 'mit Konservierungsstoff',
    3: 'mit Antioxidationsmittel',
    4: 'mit Geschmacksverstärker',
    5: 'geschwefelt',
    6: 'geschwärzt',
    7: 'gewachst',
    8: 'mit Phosphat',
    9: 'koffeinhaltig',
    10: 'chininhaltig',
    11: 'mit Süßungsmitteln',
    12: 'enthält Zuckerarten',
    13: 'enthält Phenylalanin',
    14: 'enthält Alkoholallergene',
  },
};
