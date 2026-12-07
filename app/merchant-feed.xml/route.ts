import { withAllPrices } from "@/components/shop/all-prices";
import { SITE_URL } from "@/lib/business-data";
import { productStory } from "@/lib/shop/description";
import { DELIVERY_TEXT, SHOP_CATEGORIES, pictureOf, productBySlug, sizeText } from "@/lib/shop/products";
import { getShopItems } from "@/lib/shop/server";

/**
 * Google Merchant Center product feed (RSS 2.0 + g: namespace): one item per colour of every shop model the
 * CRM can price now, grouped by model (item_group_id). Add it in Merchant Center as a scheduled fetch of
 * https://www.epicmob.ro/merchant-feed.xml. Prices are the same as on the product pages (same CRM call and
 * cache); a running offer goes in sale_price with its dates. Delivery and assembly are in the price, so
 * shipping is 0, with the 4–6 weeks (DELIVERY_TEXT) as handling time.
 */
export const revalidate = 3600;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const ron = (n: number) => `${Math.round(n)}.00 RON`;
/** 4–6 weeks, in business days */
const HANDLING = { min: 20, max: 30 };

export async function GET() {
  const { items } = await getShopItems();
  const priced = await withAllPrices(items);
  const entries: string[] = [];
  for (const item of priced) {
    const product = productBySlug(item.slug);
    if (!product) continue;
    const category = SHOP_CATEGORIES.find((c) => c.id === item.category)?.label ?? "Mobilier";
    const description = productStory(product).join(" ");
    item.variants.forEach((v, i) => {
      if (v.price == null || v.finalPrice == null) return;
      const picture = pictureOf(item.slug, v.paletteId) ?? item.photo;
      if (!picture) return;
      const link = `${SITE_URL}/magazin/${item.slug}${i === 0 ? "" : `?culoare=${encodeURIComponent(v.paletteId)}`}`;
      const sale = item.offer && v.finalPrice < v.price;
      entries.push(`<item>
<g:id>${esc(`${item.slug}__${v.paletteId}`)}</g:id>
<g:item_group_id>${esc(item.slug)}</g:item_group_id>
<g:title>${esc(`${item.name}, ${v.name}`)}</g:title>
<g:description>${esc(description)}</g:description>
<g:link>${esc(link)}</g:link>
<g:image_link>${esc(`${SITE_URL}${picture}`)}</g:image_link>
<g:availability>in_stock</g:availability>
<g:condition>new</g:condition>
<g:price>${ron(v.price)}</g:price>${sale ? `\n<g:sale_price>${ron(v.finalPrice)}</g:sale_price>\n<g:sale_price_effective_date>${item.offer!.from}T00:00:00+02:00/${item.offer!.until}T23:59:59+02:00</g:sale_price_effective_date>` : ""}
<g:brand>Epic Mob</g:brand>
<g:identifier_exists>no</g:identifier_exists>
<g:color>${esc(v.name)}</g:color>
<g:size>${esc(sizeText(product.preset))}</g:size>
<g:product_type>${esc(`Mobilier > ${category}`)}</g:product_type>
<g:shipping><g:country>RO</g:country><g:price>0.00 RON</g:price><g:min_handling_time>${HANDLING.min}</g:min_handling_time><g:max_handling_time>${HANDLING.max}</g:max_handling_time></g:shipping>
</item>`);
    });
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
<title>Epic Mob: Magazin</title>
<link>${SITE_URL}/magazin</link>
<description>Mobilier la comandă cu preț pe loc. ${esc(DELIVERY_TEXT)}, montaj inclus, garanție 5 ani.</description>
${entries.join("\n")}
</channel>
</rss>
`;
  return new Response(xml, { headers: { "content-type": "application/xml; charset=utf-8" } });
}
