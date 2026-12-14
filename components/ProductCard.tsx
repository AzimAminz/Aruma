"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { Product, brandOf, img, priceOf, rm } from "@/lib/data";
import { useShop } from "@/lib/store";
import { useMounted } from "@/lib/hooks";
import { flyToBag } from "@/lib/fly";
import { IHeart, IStar } from "./Icons";
import { useT } from "@/lib/i18n";

export function Stars({ v, n }: { v: number; n?: number }) {
  return (
    <span className="stars" aria-label={`${v} / 5`}>
      <span className="stars-row" style={{ "--v": v } as React.CSSProperties}><IStar /><IStar /><IStar /><IStar /><IStar /></span>
      {n !== undefined && <small>{v.toFixed(1)} ({n})</small>}
    </span>
  );
}

export function Price({ p, ml }: { p: Product; ml?: number }) {
  const s = p.sizes.find((x) => x.ml === ml) ?? p.sizes[0];
  const now = priceOf(s, p);
  return (
    <span className="price">
      {p.sale ? <><b className="sale">{rm(now)}</b><s>{rm(s.price)}</s></> : <b>{rm(now)}</b>}
    </span>
  );
}

export default function ProductCard({ p, eager = false, rv = true }: { p: Product; eager?: boolean; rv?: boolean }) {
  const { t } = useT();
  const mounted = useMounted();
  const { wish, toggleWish, add, openCart } = useShop();
  const liked = mounted && wish.includes(p.slug);
  const pic = useRef<HTMLImageElement>(null);
  const [busy, setBusy] = useState(false);
  const [alt, setAlt] = useState(false); // the second photo only loads once a mouse hovers the card

  const quick = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    await flyToBag(pic.current);
    add(p.slug, p.sizes[0].ml);
    setBusy(false);
    openCart(true);
  };

  return (
    <Link href={`/produk/${p.slug}`} prefetch={false} className="card" data-rv={rv || undefined}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setAlt(true); }}>
      <div className="card-img">
        <img ref={pic} src={img(p, 1, true)} alt={`${brandOf(p).name} ${p.name}`} loading={eager ? "eager" : "lazy"} width={600} height={750} />
        {alt && p.images > 1 && <img className="card-alt" src={img(p, 2, true)} alt="" decoding="async" width={600} height={750} />}
        <div className="card-tags">
          {p.sale && <span className="tag tag-sale">−{p.sale}%</span>}
          {p.tag && <span className="tag">{t(p.tag === "BARU" ? "tag_BARU" : "tag_TERLARIS")}</span>}
        </div>
        <button className={"card-wish" + (liked ? " on" : "")} aria-pressed={liked} aria-label={liked ? t("wish_remove") : t("wish_add")}
          onClick={(e) => { e.preventDefault(); toggleWish(p.slug); }}><IHeart /></button>
        <button className="card-add" data-short={t("add")} onClick={quick} aria-label={t("quick_add", p.name, p.sizes[0].ml)}>
          <span>{t("add_bag")}</span>
        </button>
      </div>
      <div className="card-body">
        <small className="card-brand">{brandOf(p).name}</small>
        <h3>{p.name}</h3>
        <span className="card-type">{p.type}{p.sizes.length > 1 ? ` · ${t("sizes_n", p.sizes.length)}` : ` · ${p.sizes[0].ml} ml`}</span>
        <div className="card-foot"><Price p={p} /></div>
      </div>
    </Link>
  );
}
