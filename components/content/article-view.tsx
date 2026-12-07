import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, ChevronRight } from "lucide-react";
import { JsonLd, buildBreadcrumbSchema } from "@/components/seo/json-ld";
import { withAllPrices } from "@/components/shop/all-prices";
import { formatPrice } from "@/components/shop/price";
import { SITE_URL } from "@/lib/business-data";
import { BLOG_ARTICLES, type BlogArticle } from "@/lib/content/blog";
import { getMaterial } from "@/lib/materials-data";
import { allPortfolioProjects } from "@/lib/portfolio-data";
import { SHOP_CATEGORIES, productBySlug, sizeText, type ShopCategory } from "@/lib/shop/products";
import { getShopItems } from "@/lib/shop/server";

/** The cover picture of an article: a portfolio project's cover or a material's hero image. */
export function articleCover(a: BlogArticle): { src: string; alt: string } | null {
  if (a.cover.portfolio) {
    const p = allPortfolioProjects.find((x) => x.slug === a.cover.portfolio);
    if (p) return p.image;
  }
  if (a.cover.material) {
    const m = getMaterial(a.cover.material);
    if (m) return { src: m.heroImage, alt: `${m.name}, ${m.tagline}` };
  }
  return null;
}

const dateText = (iso: string) => new Intl.DateTimeFormat("ro-RO", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Bucharest" }).format(new Date(`${iso}T12:00:00Z`));

/** Words of an article, for the reading time. */
const words = (a: BlogArticle) =>
  [a.lede, ...a.blocks.flatMap((b) => [b.heading, ...b.paragraphs, ...(b.list ?? [])]), ...(a.faq ?? []).flatMap((f) => [f.question, f.answer])].join(" ").split(/\s+/).length;

/** The shop models of a category with today's lowest price: a live price table inside an article. */
async function PriceTable({ category }: { category: ShopCategory }) {
  const { items } = await getShopItems();
  const mine = await withAllPrices(items.filter((i) => i.category === category));
  const rows = mine
    .map((i) => {
      const prices = i.variants.map((v) => v.finalPrice).filter((p): p is number => p != null);
      const product = productBySlug(i.slug);
      return { slug: i.slug, name: i.name, size: product ? sizeText(product.preset) : "", from: prices.length ? Math.min(...prices) : null };
    })
    .filter((r) => r.from != null)
    .sort((a, b) => (a.from as number) - (b.from as number));
  const label = SHOP_CATEGORIES.find((c) => c.id === category)?.label ?? "Modele";
  if (!rows.length) {
    return (
      <p className="content-prices__empty">
        Prețurile se actualizează chiar acum. Le găsești oricând în{" "}
        <Link href="/magazin" className="shop-matlink">
          Magazin
        </Link>
        .
      </p>
    );
  }
  return (
    <div className="content-prices">
      <table>
        <caption>{label}: prețuri de azi, cu montaj inclus</caption>
        <thead>
          <tr>
            <th scope="col">Model</th>
            <th scope="col">Dimensiuni</th>
            <th scope="col">De la</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.slug}>
              <th scope="row">
                <Link href={`/magazin/${r.slug}`} className="shop-matlink">
                  {r.name}
                </Link>
              </th>
              <td>{r.size}</td>
              <td className="content-prices__price">{formatPrice(r.from as number)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** One blog article (/blog/<slug>). Server component. */
export function ArticleView({ article }: { article: BlogArticle }) {
  const cover = articleCover(article);
  const minutes = Math.max(2, Math.round(words(article) / 200));
  const others = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);
  const url = `${SITE_URL}/blog/${article.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: url,
    ...(cover ? { image: `${SITE_URL}${cover.src}` } : {}),
    datePublished: article.published,
    dateModified: article.updated ?? article.published,
    inLanguage: "ro",
    author: { "@id": `${SITE_URL}/#business` },
    publisher: { "@id": `${SITE_URL}/#business` },
  };
  const faqSchema = article.faq?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        url,
        inLanguage: "ro",
        mainEntity: article.faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
      }
    : null;

  return (
    <main className="home-warm shop-page content-page">
      <JsonLd data={articleSchema} />
      {faqSchema && <JsonLd data={faqSchema} />}
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Acasă", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: article.title, path: `/blog/${article.slug}` },
        ])}
      />
      <article className="section-shell content-article">
        <nav className="shop-crumbs" aria-label="Unde te afli">
          <ol>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
            <li className="shop-crumbs__here">
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">{article.title}</span>
            </li>
          </ol>
        </nav>
        <header className="content-article__head">
          <p className="eyebrow-warm">
            <time dateTime={article.updated ?? article.published}>{dateText(article.updated ?? article.published)}</time> · {minutes} minute de citit
          </p>
          <h1 className="display-font shop-hero__title">{article.title}</h1>
          <p className="shop-hero__lede">{article.lede}</p>
        </header>
        {cover && (
          <div className="content-article__cover">
            <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 900px) 100vw, 900px" className="object-cover" priority />
          </div>
        )}
        <div className="content-prose content-article__body">
          {article.blocks.map((b) => (
            <section key={b.heading}>
              <h2 className="display-font">{b.heading}</h2>
              {b.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {b.list && (
                <ul>
                  {b.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
              {b.prices && <PriceTable category={b.prices} />}
            </section>
          ))}
          {article.faq && article.faq.length > 0 && (
            <section>
              <h2 className="display-font">Întrebări frecvente</h2>
              {article.faq.map((f) => (
                <details key={f.question} className="shop-faq">
                  <summary>
                    {f.question}
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{f.answer}</p>
                </details>
              ))}
            </section>
          )}
        </div>
        <aside className="content-article__links">
          <h2 className="shop-details__title">Mai departe</h2>
          <ul className="shop-landing__chips">
            {article.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="shop-opt">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </article>

      <section className="section-shell content-block" aria-labelledby="content-more">
        <h2 id="content-more" className="display-font shop-section-head__title">
          Alte articole
        </h2>
        <ArticleList articles={others} />
      </section>

      <section className="shop-custom">
        <div className="section-shell shop-custom__inner">
          <div>
            <p className="eyebrow-warm">Consultanță gratuită</p>
            <h2 className="display-font shop-section-head__title">Ai un proiect în minte?</h2>
            <p className="shop-section-head__note">Ne trimiți măsurile sau o poză și revenim cu idei, proiect 3D și o ofertă detaliată.</p>
          </div>
          <Link href="/cere-oferta" className="btn-warm btn-warm--primary">
            Cere ofertă <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

/** Cards of articles (the blog index, „Alte articole"). */
export function ArticleList({ articles, priority = false }: { articles: BlogArticle[]; priority?: boolean }) {
  return (
    <ul className="content-projects">
      {articles.map((a, i) => {
        const cover = articleCover(a);
        return (
          <li key={a.slug}>
            <Link href={`/blog/${a.slug}`} className="content-project">
              {cover && (
                <span className="content-project__img">
                  <Image src={cover.src} alt={cover.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" className="object-cover" priority={priority && i < 3} />
                </span>
              )}
              <span className="content-project__title">{a.title}</span>
              <span className="content-project__lede">{a.description}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
