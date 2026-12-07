import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceView } from "@/components/content/service-view";
import { serviceMetadata } from "@/lib/content/metadata";
import { KITCHEN_STYLE_PAGES, kitchenStylePage } from "@/lib/content/services";

export const revalidate = 600;
// only the styles listed in lib/content/services.ts
export const dynamicParams = false;

export function generateStaticParams() {
  return KITCHEN_STYLE_PAGES.map((k) => ({ tip: k.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ tip: string }> }): Promise<Metadata> {
  const page = kitchenStylePage((await params).tip);
  return page ? serviceMetadata(page) : {};
}

export default async function KitchenStylePage({ params }: { params: Promise<{ tip: string }> }) {
  const page = kitchenStylePage((await params).tip);
  if (!page) notFound();
  return <ServiceView page={page} />;
}
