"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { searchProducts } from "@/components/SearchOverlay";
import ProductCard from "@/components/ProductCard";
import { ISearch } from "@/components/Icons";
import { useT } from "@/lib/i18n";

export default function Results() {
  const q = useSearchParams().get("q") ?? "";
  const router = useRouter();
  const { t } = useT();
  const [v, setV] = useState(q);
  const found = q ? searchProducts(q) : [];

  return (
    <>
      <header className="pagehead small">
        <h1>{q ? t("results_for", q) : t("search")}</h1>
        {q && <p>{t("found_n", found.length)}</p>}
      </header>
      <form className="searchbar" onSubmit={(e) => { e.preventDefault(); router.push(`/cari?q=${encodeURIComponent(v)}`); }}>
        <ISearch />
        <input value={v} onChange={(e) => setV(e.target.value)} placeholder={t("search_ph")} aria-label={t("search")} />
        <button className="btn btn-dark">{t("search")}</button>
      </form>
      {q && found.length === 0 ? (
        <div className="empty">
          <p>{t("nothing_for", q)}</p>
          <Link href="/koleksi/semua" className="btn btn-line">{t("see_all_btn")}</Link>
        </div>
      ) : (
        <div className="grid4">{found.map((p) => <ProductCard key={p.slug} p={p} rv={false} />)}</div>
      )}
    </>
  );
}
