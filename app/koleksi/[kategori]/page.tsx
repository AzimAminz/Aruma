import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";
import Listing from "@/components/Listing";
import { CATEGORIES, PRODUCTS } from "@/lib/data";
import { CATEGORIES_EN } from "@/lib/data-en";
import { CatHead } from "@/components/Loc";

// Static export: only the pre-built paths exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(CATEGORIES).map((kategori) => ({ kategori }));
}

export async function generateMetadata({ params }: { params: Promise<{ kategori: string }> }): Promise<Metadata> {
  const { kategori } = await params;
  return { title: CATEGORIES_EN[kategori]?.title ?? "Collection" };
}

export default async function Page({ params }: { params: Promise<{ kategori: string }> }) {
  const { kategori } = await params;
  const c = CATEGORIES[kategori];
  if (!c) notFound();
  const base = PRODUCTS.filter(c.filter);
  return (
    <div className="wrap pagetop">
      <CatHead kategori={kategori} />
      <Suspense fallback={<div className="grid3" />}>
        <Listing base={base} />
      </Suspense>
    </div>
  );
}
