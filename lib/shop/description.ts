import { ROOM_LABELS, sizeText, withMirror, type ShopProduct } from "./products";

/**
 * „Despre model": a few sentences about one shop model, for the product page and its Product schema, built
 * from the model's own facts (category, size, doors, drawers, rooms) so every page reads differently and
 * nothing is invented. The tagline stays the first sentence.
 */

const list = (xs: string[]) => (xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} și ${xs[xs.length - 1]}`);

/** „dormitor, hol și camera copilului" */
function roomsText(product: ShopProduct): string {
  return list(product.rooms.map((r) => (r === "copii" ? "camera copilului" : ROOM_LABELS[r].toLowerCase())));
}

function drawerCount(product: ShopProduct): number {
  const s = product.preset.shape;
  let n = 0;
  for (const c of s.columns) {
    if (c.content === "SERTARE" || c.content === "BARA_SERTARE") n += c.drawers ?? (c.content === "SERTARE" ? 3 : 2);
    if (c.content === "LAVOAR") n += c.drawers ?? 2;
    if (c.content === "PLITA") n += c.drawers ?? 3;
  }
  if (s.bottom?.type === "SERTARE") n += (s.bottom.drawers ?? 2) * s.columns.length;
  return n;
}

const USE: Record<ShopProduct["category"], string> = {
  dulapuri: "Interiorul e împărțit în compartimente cu bară de haine, polițe și sertare, iar adâncimea lasă umerașele să stea drept.",
  comode: "Sertarele se deschid complet, așa că vezi tot ce e în ele, și se închid lin, fără zgomot.",
  biblioteci: "Polițele sunt din PAL de 18 mm, groase cât să țină cărți fără să se curbeze, iar spatele deschis sau închis se alege după cameră.",
  suspendate: "Se prinde direct de perete, așa că podeaua rămâne liberă și se curăță ușor dedesubt.",
  bucatarii: "Lăsăm loc exact pentru electrocasnicele și chiuveta ta, iar la montaj le încastrăm.",
  baie: "Blatul e decupat pentru lavoarul ales de tine, iar canturile sunt sigilate pentru umezeala din baie.",
};

export function productStory(product: ShopProduct): string[] {
  const { preset } = product;
  const s = preset.shape;
  const drawers = drawerCount(product);
  const size = sizeText(preset);

  const first = [
    preset.tagline,
    `Modelul ${preset.name} are ${size}${s.category === "BUCATARIE" ? "" : " (lățime × înălțime × adâncime)"} și se potrivește în ${roomsText(product)}.`,
    USE[product.category],
  ];
  if (drawers > 0) first.push(`Are ${drawers} ${drawers === 1 ? "sertar" : "sertare"} pe glisiere Blum TANDEM cu închidere lină.`);
  if (withMirror(preset)) first.push(s.category === "BAIE" ? "Deasupra, un dulap cu uși oglindă ține tot ce folosești zilnic la îndemână." : "Ușile cu oglindă măresc optic camera și te scutesc de o oglindă separată.");

  const second = [
    `Corpurile le facem în atelierul nostru, din PAL melaminat de 18 mm, cu cant ABS pe toate muchiile, și le poți alege în ${product.paletteIds.length === 1 ? "combinația de culori din poză" : `${product.paletteIds.length} combinații de culori`}.`,
    "Prețul include livrarea și montajul, iar pentru tot ce montăm ai garanție 5 ani.",
    "Dacă ai nevoie de altă lățime, alt interior sau altă culoare, deschide modelul în Atelierul 3D și vezi prețul nou pe loc.",
  ];
  return [first.join(" "), second.join(" ")];
}
