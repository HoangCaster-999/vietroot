import { menu } from '../data/menu.mjs';
import { drinks } from '../data/drinks.mjs';

/** Nur Kategorien mit offiziellen Inhalten (Mittagstisch bleibt bis dahin verborgen). */
export const publishedCategories = () =>
  menu.filter((c) => c.published !== false && c.items.length > 0);

/** Gericht anhand der Kartennummer finden (z. B. '23', 'B4'). */
export const findItem = (no) => {
  for (const c of menu) {
    const it = c.items.find((i) => i.no === no);
    if (it) return { ...it, category: c.id };
  }
  throw new Error(`Gericht Nr. ${no} nicht in menu.mjs gefunden`);
};

/** Getränk anhand des Namens finden (drinks.mjs, Gruppen vom Typ „items“). */
export const findDrink = (name) => {
  for (const g of drinks) {
    const it = (g.items || []).find((i) => i.name === name);
    if (it) return { ...it, group: g.id };
  }
  throw new Error(`Getränk „${name}“ nicht in drinks.mjs gefunden`);
};

/** Hat das Gericht eine vegetarische Variante? (Blatt-Symbol laut Karte) */
export const hasVeg = (it) =>
  (it.flags || []).includes('veg') || (it.options || []).some((o) => o.veg);
