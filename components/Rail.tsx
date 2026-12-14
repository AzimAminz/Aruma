"use client";
import Link from "next/link";
import { useRef } from "react";
import { Product } from "@/lib/data";
import ProductCard from "./ProductCard";
import { IArrow } from "./Icons";
import { useT } from "@/lib/i18n";

export default function Rail({ title, kicker, items, more }: { title: React.ReactNode; kicker?: React.ReactNode; items: Product[]; more?: { href: string; label: React.ReactNode } }) {
  const { t } = useT();
  const track = useRef<HTMLDivElement>(null);
  const go = (d: number) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.8, behavior: "smooth" });
  if (!items.length) return null;
  return (
    <section className="rail-sec">
      <div className="wrap">
        <div className="sec-head row">
          <div>{kicker && <p className="kicker" data-rv>{kicker}</p>}<h2 data-rv>{title}</h2></div>
          <div className="rail-nav">
            {more && <Link className="link-under" href={more.href}>{more.label}</Link>}
            <button onClick={() => go(-1)} aria-label={t("a_prev")}><IArrow className="ic flip" /></button>
            <button onClick={() => go(1)} aria-label={t("a_next")}><IArrow /></button>
          </div>
        </div>
      </div>
      <div className="rail" ref={track} data-lenis-prevent-horizontal>
        {items.map((p) => <ProductCard key={p.slug} p={p} />)}
      </div>
    </section>
  );
}
