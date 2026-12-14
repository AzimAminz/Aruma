"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { BRANDS, PRODUCTS, brandOf, img, priceOf, rm } from "@/lib/data";
import { useShop } from "@/lib/store";
import { IX, ISearch, IArrow } from "./Icons";
import { useT } from "@/lib/i18n";
import { PRODUCTS_EN } from "@/lib/data-en";

const POPULAR = { en: ["Coco Mademoiselle", "Acqua di Giò", "vanilla", "fresh", "Dior", "gift"], ms: ["Coco Mademoiselle", "Acqua di Giò", "vanila", "segar", "Dior", "hadiah"] };

export function searchProducts(q: string) {
  const t = q.trim().toLowerCase();
  if (!t) return [];
  return PRODUCTS.filter((p) => {
    const e = PRODUCTS_EN[p.slug];
    const hay = [p.name, brandOf(p).name, p.family, p.gender, p.type, p.line, ...p.notes.top, ...p.notes.heart, ...p.notes.base,
      e?.line ?? "", ...(e ? [...e.notes.top, ...e.notes.heart, ...e.notes.base] : []), { wanita: "women her", lelaki: "men him", unisex: "unisex" }[p.gender]].join(" ").toLowerCase();
    return t.split(/\s+/).every((w) => hay.includes(w) || (w === "segar" && p.family === "fresh") || ((w === "hadiah" || w === "gift") && p.sizes[0].price < 400));
  });
}

export default function SearchOverlay() {
  const { t, lang } = useT();
  const { searchOpen, openSearch } = useShop();
  const [q, setQ] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const res = useMemo(() => searchProducts(q), [q]);
  const brands = useMemo(() => (q.trim() ? BRANDS.filter((b) => b.name.toLowerCase().includes(q.trim().toLowerCase())) : []), [q]);

  useEffect(() => {
    const el = box.current; if (!el) return;
    if (searchOpen) {
      el.hidden = false;
      gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 });
      gsap.fromTo(el.querySelector(".search-in"), { y: -30 }, { y: 0, duration: 0.5, ease: "power3.out" });
      setTimeout(() => input.current?.focus(), 50);
    } else if (!el.hidden) {
      gsap.to(el, { autoAlpha: 0, duration: 0.25, onComplete: () => { el.hidden = true; } });
    }
  }, [searchOpen]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") openSearch(false);
      if (e.key === "/" && !(e.target as HTMLElement).closest("input,textarea")) { e.preventDefault(); openSearch(true); }
    };
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [openSearch]);

  const close = () => openSearch(false);
  return (
    <div className="search" ref={box} hidden role="dialog" aria-modal="true" aria-label={t("a_search")}>
      <div className="search-in wrap">
        <form className="search-bar" onSubmit={(e) => { e.preventDefault(); if (q.trim()) { close(); router.push(`/cari?q=${encodeURIComponent(q.trim())}`); } }}>
          <ISearch />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search_ph_long")} aria-label={t("a_search")} />
          <button type="button" onClick={close} aria-label={t("a_close")}><IX /></button>
        </form>
        {!q.trim() ? (
          <div className="search-pop">
            <h4>{t("popular")}</h4>
            <div className="chips">{POPULAR[lang].map((p) => <button key={p} onClick={() => setQ(p)}>{p}</button>)}</div>
          </div>
        ) : (
          <div className="search-res">
            {brands.length > 0 && (
              <div className="search-brands">
                {brands.map((b) => <Link key={b.slug} href={`/jenama/${b.slug}`} onClick={close}>{b.name} <IArrow /></Link>)}
              </div>
            )}
            {res.length === 0 && brands.length === 0 && <p className="muted">{t("nothing_for", q)}</p>}
            <div className="search-grid">
              {res.slice(0, 6).map((p) => (
                <Link key={p.slug} href={`/produk/${p.slug}`} onClick={close} className="search-item">
                  <img src={img(p, 1, true)} alt="" />
                  <span><small>{brandOf(p).name}</small><b>{p.name}</b><em>{rm(priceOf(p.sizes[0], p))}</em></span>
                </Link>
              ))}
            </div>
            {res.length > 6 && <Link className="link-under" href={`/cari?q=${encodeURIComponent(q)}`} onClick={close}>{t("all_results", res.length)}</Link>}
          </div>
        )}
      </div>
      <button className="search-shade" aria-label={t("a_close")} onClick={close} tabIndex={-1} />
    </div>
  );
}
