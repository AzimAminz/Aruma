"use client";
import Link from "next/link";
import { PRODUCTS, productBySlug } from "@/lib/data";
import { useShop } from "@/lib/store";
import { useMounted } from "@/lib/hooks";
import ProductCard from "@/components/ProductCard";
import Rail from "@/components/Rail";
import { useT } from "@/lib/i18n";

export default function Wishlist() {
  const mounted = useMounted();
  const { wish } = useShop();
  const { t } = useT();
  const items = mounted ? wish.map((s) => productBySlug(s)).filter((p): p is NonNullable<typeof p> => !!p) : [];

  return (
    <div className="wrap page-pad">
      <header className="pagehead small">
        <h1>{t("wishlist")}</h1>
        <p>{mounted ? t("saved_n", items.length) : ""}</p>
      </header>
      {mounted && items.length === 0 ? (
        <div className="empty">
          <p>{t("wish_empty")}</p>
          <Link href="/koleksi/semua" className="btn btn-dark">{t("see_everything")}</Link>
        </div>
      ) : (
        <div className="grid4">{items.map((p) => <ProductCard key={p.slug} p={p} />)}</div>
      )}
      <Rail kicker={t("idea")} title={t("new_title")} items={PRODUCTS.filter((p) => p.tag === "BARU" || p.year >= 2015)} />
    </div>
  );
}
