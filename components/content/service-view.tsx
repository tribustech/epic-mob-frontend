import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, ChevronRight, PencilRuler, ShieldCheck, Truck, Wrench } from "lucide-react";
import { JsonLd, buildBreadcrumbSchema } from "@/components/seo/json-ld";
import { withAllPrices } from "@/components/shop/all-prices";
import { ProductCard } from "@/components/shop/product-card";
import { SITE_URL } from "@/lib/business-data";
import { BLOG_ARTICLES } from "@/lib/content/blog";
import { KITCHEN_STYLE_PAGES, PROCESS_STEPS, SERVICE_PAGES, type ServicePage } from "@/lib/content/services";
import { allPortfolioProjects, roomLabel } from "@/lib/portfolio-data";
import { DELIVERY_TEXT } from "@/lib/shop/products";
import { getShopItems, type ShopItem } from "@/lib/shop/server";

const MAX_SHOP = 4;

/** The shop models a service page shows (picked by slug, else by category or room), every colour priced. */
async function shopItemsFor(page: ServicePage): Promise<ShopItem[]> {
  if (!page.shop) return [];
  const { items } = await getShopItems();
  const { slugs, category, room } = page.shop;
  const mine = slugs
    ? slugs.map((s) => items.find((i) => i.slug === s)).filter((i): i is ShopItem => !!i)
    : items.filter((i) => (category ? i.category === category : true) && (room ? i.rooms.includes(room) : true));
  // offers and „Cel mai ales" first, like the shop
  const shown = [...mine].sort((a, b) => Number(!!b.offer) - Number(!!a.offer) || Number(!!b.badge) - Number(!!a.badge)).slice(0, MAX_SHOP);
  return withAllPrices(shown);
}

const stripTags = (html: string) => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");

/** A service page (/mobila-la-comanda, /bucatarii-la-comanda, …) or a kitchen style page. Server component. */
export async function ServiceView({ page }: { page: ServicePage }) {
  const parent = page.parent ? SERVICE_PAGES.find((s) => s.slug === page.parent) : undefined;
  const projects = page.portfolio.map((slug) => allPortfolioProjects.find((p) => p.slug === slug)).filter((p) => !!p);
  const items = await shopItemsFor(page);
  const articles = page.articles.map((slug) => BLOG_ARTICLES.find((a) => a.slug === slug)).filter((a) => !!a);
  const styles = page.slug === "bucatarii-la-comanda" ? KITCHEN_STYLE_PAGES : page.parent ? KITCHEN_STYLE_PAGES.filter((k) => k.slug !== page.slug) : [];
  const otherServices = SERVICE_PAGES.filter((s) => s.slug !== page.slug && s.slug !== page.parent);

  const crumbs = [{ name: "Acasă", path: "/" }, ...(parent ? [{ name: parent.name, path: parent.path }] : []), { name: page.name, path: page.path }];
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${page.path}#service`,
    name: page.h1,
    serviceType: page.serviceType,
    description: page.description,
    url: `${SITE_URL}${page.path}`,
    provider: { "@id": `${SITE_URL}/#business` },
    areaServed: page.slug === "mobila-la-comanda-bucuresti" ? [{ "@type": "City", name: "București" }, { "@type": "AdministrativeArea", name: "Ilfov" }] : { "@type": "Country", name: "România" },
    inLanguage: "ro",
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: `${SITE_URL}${page.path}`,
    inLanguage: "ro",
    mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  };

  return (
    <main className="home-warm shop-page content-page">
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd data={buildBreadcrumbSchema(crumbs)} />

      <section className="shop-hero">
        <div className="section-shell">
          <nav className="shop-crumbs" aria-label="Unde te afli">
            <ol>
              {crumbs.slice(0, -1).map((c, i) => (
                <li key={c.path}>
                  {i > 0 && <ChevronRight size={14} aria-hidden="true" />}
                  <Link href={c.path}>{c.name}</Link>
                </li>
              ))}
              <li className="shop-crumbs__here">
                <ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page">{page.name}</span>
              </li>
            </ol>
          </nav>
        </div>
        <div className="section-shell shop-hero__inner shop-landing__hero">
          <div className="shop-hero__text">
            <p className="eyebrow-warm">{page.eyebrow}</p>
            <h1 className="display-font shop-hero__title">{page.h1}</h1>
            <p className="shop-hero__lede">{page.intro[0]}</p>
            <div className="content-hero__cta">
              <Link href="/cere-oferta" className="btn-warm btn-warm--primary">
                Cere ofertă gratuită <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/configurator" className="btn-warm btn-warm--ghost">
                <PencilRuler size={16} aria-hidden="true" /> Încearcă Atelierul 3D
              </Link>
            </div>
          </div>
          <ul className="shop-usp">
            <li>
              <Truck size={18} aria-hidden="true" /> {DELIVERY_TEXT}
            </li>
            <li>
              <Wrench size={18} aria-hidden="true" /> Montaj inclus
            </li>
            <li>
              <ShieldCheck size={18} aria-hidden="true" /> Garanție 5 ani
            </li>
            <li>
              <PencilRuler size={18} aria-hidden="true" /> Proiect 3D înainte de semnare
            </li>
          </ul>
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section-shell content-block" aria-labelledby="content-projects">
          <div className="shop-section-head">
            <h2 id="content-projects" className="display-font shop-section-head__title">
              Proiecte făcute de noi
            </h2>
            <Link href="/portfolio" className="btn-warm btn-warm--ghost">
              Tot portofoliul <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ul className="content-projects">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <Link href={`/portfolio/${p.slug}`} className="content-project">
                  <span className="content-project__img">
                    <Image src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" className="object-cover" priority={i < 2} />
                  </span>
                  <span className="content-project__room">{roomLabel[p.category]}</span>
                  <span className="content-project__title">{stripTags(p.title)}</span>
                  <span className="content-project__lede">{p.lede}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="section-shell content-block content-columns">
        <div className="content-prose">
          {page.intro.slice(1).map((p) => (
            <p key={p}>{p}</p>
          ))}
          {page.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="display-font">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.list && (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <aside className="content-aside">
          <h2 className="shop-details__title">Ce primești</h2>
          <ul className="content-checks">
            {page.includes.map((x) => (
              <li key={x}>
                <Check size={16} aria-hidden="true" /> {x}
              </li>
            ))}
          </ul>
          <h2 className="shop-details__title content-aside__next">Despre materiale</h2>
          <ul className="shop-landing__materials">
            {page.materials.map((m) => (
              <li key={m.href}>
                <Link href={m.href} className="shop-matlink">
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      {styles.length > 0 && (
        <nav className="section-shell content-block" aria-labelledby="content-styles">
          <h2 id="content-styles" className="display-font shop-section-head__title">
            {page.parent ? "Alte tipuri de bucătării" : "Tipuri de bucătării"}
          </h2>
          <ul className="content-tiles">
            {styles.map((k) => (
              <li key={k.slug}>
                <Link href={k.path} className="content-tile">
                  <span className="content-tile__name">{k.name}</span>
                  <span className="content-tile__text">{k.intro[0].split(". ")[0]}.</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <section className="section-shell content-block" aria-labelledby="content-process">
        <h2 id="content-process" className="display-font shop-section-head__title">
          Cum lucrăm, pas cu pas
        </h2>
        <ol className="content-steps">
          {PROCESS_STEPS.map((s, i) => (
            <li key={s.title}>
              <span className="content-steps__n">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {page.shop && items.length > 0 && (
        <section className="section-shell content-block" aria-labelledby="content-shop">
          <div className="shop-section-head">
            <h2 id="content-shop" className="display-font shop-section-head__title">
              {page.shop.label}
            </h2>
            <Link href={page.shop.href} className="btn-warm btn-warm--ghost">
              Vezi toate <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <p className="shop-section-head__note">Modele gata desenate, cu prețul calculat pe loc. Le poți modifica în Atelierul 3D.</p>
          <ul className="shop-grid shop-grid--four">
            {items.map((item) => (
              <li key={item.slug}>
                <ProductCard item={item} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="section-shell content-block shop-landing__about">
        <div className="shop-landing__faq">
          <h2 className="display-font shop-section-head__title">Întrebări frecvente</h2>
          {page.faq.map((f) => (
            <details key={f.question} className="shop-faq">
              <summary>
                {f.question}
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>{f.answer}</p>
            </details>
          ))}
          <p className="shop-landing__more">
            Alte întrebări?{" "}
            <Link href="/intrebari-frecvente" className="shop-matlink">
              Vezi toate răspunsurile
            </Link>
            .
          </p>
        </div>
        {articles.length > 0 && (
          <div>
            <h2 className="display-font shop-section-head__title">De citit înainte să comanzi</h2>
            <ul className="content-reads">
              {articles.map((a) => (
                <li key={a.slug}>
                  <Link href={`/blog/${a.slug}`} className="content-read">
                    <span className="content-read__title">{a.title}</span>
                    <span className="content-read__text">{a.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <nav className="section-shell shop-landing__nav" aria-label="Alte servicii">
        <div>
          <h2 className="shop-details__title">Alte servicii</h2>
          <ul className="shop-landing__chips">
            {otherServices.map((s) => (
              <li key={s.path}>
                <Link href={s.path} className="shop-opt">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="shop-details__title">Magazin</h2>
          <ul className="shop-landing__chips">
            <li>
              <Link href="/magazin" className="shop-opt">
                Toate modelele cu preț
              </Link>
            </li>
            <li>
              <Link href="/configurator" className="shop-opt">
                Atelierul 3D
              </Link>
            </li>
            <li>
              <Link href="/blog" className="shop-opt">
                Blog
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <section className="shop-custom">
        <div className="section-shell shop-custom__inner">
          <div>
            <p className="eyebrow-warm">Consultanță gratuită</p>
            <h2 className="display-font shop-section-head__title">Spune-ne ce ai în minte</h2>
            <p className="shop-section-head__note">Ne trimiți măsurile sau o poză și revenim cu idei, proiect 3D și o ofertă detaliată, fără obligații.</p>
          </div>
          <Link href="/cere-oferta" className="btn-warm btn-warm--primary">
            Cere ofertă <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
