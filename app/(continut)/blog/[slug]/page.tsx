import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView, articleCover } from "@/components/content/article-view";
import { BLOG_ARTICLES, articleBySlug } from "@/lib/content/blog";
import { baseOpenGraph } from "@/lib/seo";

// price tables come from the CRM (cached 10 minutes)
export const revalidate = 600;
export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const article = articleBySlug((await params).slug);
  if (!article) return {};
  const title = article.seoTitle ?? article.title;
  const cover = articleCover(article);
  return {
    title,
    description: article.description,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      ...baseOpenGraph,
      type: "article",
      title,
      description: article.description,
      url: `/blog/${article.slug}`,
      publishedTime: article.published,
      modifiedTime: article.updated ?? article.published,
      ...(cover ? { images: [{ url: cover.src, alt: cover.alt }] } : {}),
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const article = articleBySlug((await params).slug);
  if (!article) notFound();
  return <ArticleView article={article} />;
}
