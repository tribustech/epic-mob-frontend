import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { ArticleList } from "@/components/content/article-view";
import { JsonLd, buildBreadcrumbSchema } from "@/components/seo/json-ld";
import { SITE_URL } from "@/lib/business-data";
import { BLOG_ARTICLES } from "@/lib/content/blog";
import { baseOpenGraph } from "@/lib/seo";

const title = "Blog: ghiduri pentru mobila la comandă | Epic Mob";
const description =
  "Prețuri reale, materiale explicate și sfaturi practice pentru bucătării, dressinguri și mobilier de baie la comandă, de la atelierul Epic Mob.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog" },
  openGraph: { ...baseOpenGraph, title, description, url: "/blog" },
};

const newestFirst = [...BLOG_ARTICLES].sort((a, b) => (b.updated ?? b.published).localeCompare(a.updated ?? a.published));

export default function BlogPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    name: "Blogul Epic Mob",
    url: `${SITE_URL}/blog`,
    inLanguage: "ro",
    publisher: { "@id": `${SITE_URL}/#business` },
    blogPost: newestFirst.map((a) => ({ "@type": "BlogPosting", headline: a.title, url: `${SITE_URL}/blog/${a.slug}`, datePublished: a.published })),
  };
  return (
    <main className="home-warm shop-page content-page">
      <JsonLd data={schema} />
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Acasă", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <section className="shop-hero">
        <div className="section-shell">
          <nav className="shop-crumbs" aria-label="Unde te afli">
            <ol>
              <li>
                <Link href="/">Acasă</Link>
              </li>
              <li className="shop-crumbs__here">
                <ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page">Blog</span>
              </li>
            </ol>
          </nav>
        </div>
        <div className="section-shell shop-landing__hero">
          <p className="eyebrow-warm">Blog</p>
          <h1 className="display-font shop-hero__title">Ghiduri pentru mobila la comandă</h1>
          <p className="shop-hero__lede">
            Ce întreabă clienții înainte să comande, cu răspunsuri din atelier: prețuri reale, materiale, feronerie și cum decurge o comandă.
          </p>
        </div>
      </section>
      <section className="section-shell content-block">
        <ArticleList articles={newestFirst} priority />
      </section>
    </main>
  );
}
