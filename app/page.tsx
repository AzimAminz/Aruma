import { Hero, BrandMarquee, Families, Bestsellers, Campaigns, Quiz, Why, Visit } from "@/components/Home";
import Rail from "@/components/Rail";
import { PRODUCTS } from "@/lib/data";
import { T } from "@/lib/i18n";

export default function Home() {
  return (
    <>
      <Hero />
      <BrandMarquee />
      <Bestsellers />
      <Campaigns />
      <Families />
      <Rail title={<T k="new_title" />} items={PRODUCTS.filter((p) => p.year >= 2006).sort((a, b) => b.year - a.year)} more={{ href: "/koleksi/baru", label: <T k="see_all" /> }} />
      <Quiz />
      <Why />
      <Visit />
    </>
  );
}
