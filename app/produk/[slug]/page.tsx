import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS, brandOf, productBySlug } from "@/lib/data";
import ProductView from "@/components/ProductView";
import { pLine } from "@/lib/data-en";

// Static export: only the pre-built paths exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) return {};
  return { title: `${brandOf(p).name} ${p.name}`, description: pLine(p, "en") };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = productBySlug(slug);
  if (!p) notFound();
  return <ProductView slug={p.slug} />;
}
