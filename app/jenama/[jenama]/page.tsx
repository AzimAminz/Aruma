import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";
import Listing from "@/components/Listing";
import { BRANDS, PRODUCTS, img } from "@/lib/data";
import { BrandHeroText } from "@/components/Loc";

// Static export: only the pre-built paths exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return BRANDS.map((b) => ({ jenama: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ jenama: string }> }): Promise<Metadata> {
  const { jenama } = await params;
  return { title: BRANDS.find((b) => b.slug === jenama)?.name ?? "Brands" };
}

export default async function Page({ params }: { params: Promise<{ jenama: string }> }) {
  const { jenama } = await params;
  const b = BRANDS.find((x) => x.slug === jenama);
  if (!b) notFound();
  const base = PRODUCTS.filter((p) => p.brand === b.slug);
  return (
    <>
      <section className="brandhero">
        <div className="wrap brandhero-in">
          <BrandHeroText slug={b.slug} />
          <div className="brandhero-imgs">{base.slice(0, 2).map((p, i) => <img key={p.slug} src={img(p, 1)} alt="" className={"bh" + i} />)}</div>
        </div>
      </section>
      <div className="wrap" style={{ paddingTop: 40 }}>
        <Suspense fallback={<div className="grid3" />}>
          <Listing base={base} lockBrand={b.slug} />
        </Suspense>
      </div>
    </>
  );
}
