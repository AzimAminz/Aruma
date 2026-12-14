"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { BRANDS, FAMILIES, PRODUCTS, Product, priceOf } from "@/lib/data";
import ProductCard from "./ProductCard";
import { IFilter, IX } from "./Icons";
import { useT, type Key } from "@/lib/i18n";

type F = { brand: string[]; gender: string[]; family: string[]; type: string[]; price: string; when: string };
const PRICES = [["", "p_all"], ["0-200", "p_1"], ["200-400", "p_2"], ["400-9999", "p_3"]] as const;
const SORTS = [["pop", "s_pop"], ["new", "s_new"], ["lo", "s_lo"], ["hi", "s_hi"], ["rate", "s_rate"]] as const;
const G: Record<string, Key> = { wanita: "tab_women", lelaki: "tab_men", unisex: "nav_unisex" };
const W: Record<string, Key> = { "": "w_any", siang: "w_day", malam: "w_night" };

export default function Listing({ base, lockBrand }: { base: Product[]; lockBrand?: string }) {
  const { t } = useT();
  const tk = t as (k: Key) => string;
  const sp = useSearchParams();
  const [f, setF] = useState<F>({ brand: [], gender: [], family: sp.get("bau") ? [sp.get("bau")!] : [], type: [], price: "", when: sp.get("masa") ?? "" });
  const [sort, setSort] = useState("pop");
  const [shown, setShown] = useState(12);
  const [open, setOpen] = useState(false);
  const grid = useRef<HTMLDivElement>(null);

  const list = useMemo(() => {
    let r = base.filter((p) =>
      (!f.brand.length || f.brand.includes(p.brand)) &&
      (!f.gender.length || f.gender.includes(p.gender)) &&
      (!f.family.length || f.family.includes(p.family)) &&
      (!f.type.length || f.type.includes(p.type)) &&
      (!f.when || p.when.includes(f.when as "siang" | "malam")) &&
      (!f.price || (() => { const [a, b] = f.price.split("-").map(Number); const v = priceOf(p.sizes[0], p); return v >= a && v < b; })())
    );
    const pr = (p: Product) => priceOf(p.sizes[0], p);
    r = [...r].sort((a, b) => sort === "lo" ? pr(a) - pr(b) : sort === "hi" ? pr(b) - pr(a) : sort === "new" ? b.year - a.year : sort === "rate" ? b.rating - a.rating : b.reviews - a.reviews);
    return r;
  }, [base, f, sort]);

  useEffect(() => {
    if (!grid.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(grid.current.children, { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.03, duration: 0.5, ease: "power3.out", overwrite: true });
  }, [list]);

  const tog = (k: "brand" | "gender" | "family" | "type", v: string) => setF((o) => ({ ...o, [k]: o[k].includes(v) ? o[k].filter((x) => x !== v) : [...o[k], v] }));
  const chips: [string, () => void][] = [
    ...f.brand.map((b): [string, () => void] => [BRANDS.find((x) => x.slug === b)!.name, () => tog("brand", b)]),
    ...f.gender.map((g): [string, () => void] => [tk(G[g]), () => tog("gender", g)]),
    ...f.family.map((g): [string, () => void] => [g, () => tog("family", g)]),
    ...f.type.map((g): [string, () => void] => [g, () => tog("type", g)]),
    ...(f.price ? [[tk(PRICES.find((x) => x[0] === f.price)![1]), () => setF((o) => ({ ...o, price: "" }))] as [string, () => void]] : []),
    ...(f.when ? [[tk(W[f.when]), () => setF((o) => ({ ...o, when: "" }))] as [string, () => void]] : []),
  ];
  const count = (pred: (p: Product) => boolean) => base.filter(pred).length;
  const brands = BRANDS.filter((b) => base.some((p) => p.brand === b.slug));

  const Group = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <details className="fgroup" open><summary>{title}</summary><div>{children}</div></details>
  );

  return (
    <div className="listing">
      <aside className={"filters" + (open ? " open" : "")} data-lenis-prevent>
        <div className="filters-head"><b>{t("filter")}</b><button onClick={() => setOpen(false)} aria-label={t("a_close")}><IX /></button></div>
        {!lockBrand && (
          <Group title={t("f_brand")}>
            {brands.map((b) => <label key={b.slug}><input type="checkbox" checked={f.brand.includes(b.slug)} onChange={() => tog("brand", b.slug)} />{b.name}<small>{count((p) => p.brand === b.slug)}</small></label>)}
          </Group>
        )}
        <Group title={t("f_for")}>
          {["wanita", "lelaki", "unisex"].filter((g) => count((p) => p.gender === g)).map((g) => <label key={g}><input type="checkbox" checked={f.gender.includes(g)} onChange={() => tog("gender", g)} /><span>{tk(G[g])}</span><small>{count((p) => p.gender === g)}</small></label>)}
        </Group>
        <Group title={t("f_family")}>
          {FAMILIES.filter((x) => count((p) => p.family === x.slug)).map((x) => <label key={x.slug}><input type="checkbox" checked={f.family.includes(x.slug)} onChange={() => tog("family", x.slug)} /><i className="swatch" style={{ background: x.color }} />{x.name}<small>{count((p) => p.family === x.slug)}</small></label>)}
        </Group>
        <Group title={t("f_conc")}>
          {["Eau de Parfum", "Eau de Toilette"].map((x) => <label key={x}><input type="checkbox" checked={f.type.includes(x)} onChange={() => tog("type", x)} />{x}<small>{count((p) => p.type === x)}</small></label>)}
        </Group>
        <Group title={t("f_price")}>
          {PRICES.map(([v, l]) => <label key={v}><input type="radio" name="price" checked={f.price === v} onChange={() => setF((o) => ({ ...o, price: v }))} />{tk(l)}</label>)}
        </Group>
        <Group title={t("f_when")}>
          {["", "siang", "malam"].map((v) => <label key={v}><input type="radio" name="when" checked={f.when === v} onChange={() => setF((o) => ({ ...o, when: v }))} />{tk(W[v])}</label>)}
        </Group>
        <button className="btn btn-dark btn-block filters-done" onClick={() => setOpen(false)}>{t("show_n", list.length)}</button>
      </aside>

      <div className="results">
        <div className="toolbar">
          <button className="btn btn-line btn-sm filters-btn" onClick={() => setOpen(true)}><IFilter /> {t("filter")} {chips.length ? `(${chips.length})` : ""}</button>
          <span className="muted">{t("products_n", list.length)}</span>
          <label className="sort">{t("sort")} <select value={sort} onChange={(e) => setSort(e.target.value)}>{SORTS.map(([v, l]) => <option key={v} value={v}>{tk(l)}</option>)}</select></label>
        </div>
        {chips.length > 0 && (
          <div className="active-chips">
            {chips.map(([l, rm]) => <button key={l} onClick={rm}>{l} <IX /></button>)}
            <button className="link-under small" onClick={() => setF({ brand: [], gender: [], family: [], type: [], price: "", when: "" })}>{t("clear_all")}</button>
          </div>
        )}
        {list.length === 0 ? (
          <div className="empty"><p className="serif">{t("no_match")}</p><p className="muted">{t("no_match_p")}</p></div>
        ) : (
          <div className="grid3" ref={grid}>{list.slice(0, shown).map((p, i) => <ProductCard key={p.slug} p={p} eager={i < 3} rv={false} />)}</div>
        )}
        {list.length > shown && (
          <div className="center loadmore">
            <p className="muted small">{t("showing", shown, list.length)}</p>
            <i className="bar"><span style={{ width: (shown / list.length) * 100 + "%" }} /></i>
            <button className="btn btn-line" onClick={() => setShown(shown + 12)}>{t("load_more")}</button>
          </div>
        )}
      </div>
      {open && <button className="filters-shade" onClick={() => setOpen(false)} aria-label={t("a_close")} />}
    </div>
  );
}

export const allProducts = PRODUCTS;
