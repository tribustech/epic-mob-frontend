import type { Metadata } from "next";
import { baseOpenGraph } from "../seo";
import type { ServicePage } from "./services";
import { allPortfolioProjects } from "../portfolio-data";

/** Metadata of a service or kitchen-style page: its own title and description, the first project as the share picture. */
export function serviceMetadata(page: ServicePage): Metadata {
  const cover = allPortfolioProjects.find((p) => p.slug === page.portfolio[0])?.image;
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      ...baseOpenGraph,
      title: page.title,
      description: page.description,
      url: page.path,
      ...(cover ? { images: [{ url: cover.src, alt: cover.alt }] } : {}),
    },
  };
}
