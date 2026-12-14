"use client";
// Small client pieces so server pages can show text in the chosen language.
import Link from "next/link";
import { BRANDS, CATEGORIES, PRODUCTS, img } from "@/lib/data";
import { CATEGORIES_EN, CATEGORIES_MS_SHORT, bBlurb, bCountry } from "@/lib/data-en";
import { useT } from "@/lib/i18n";

export function CatHead({ kategori }: { kategori: string }) {
  const { t, lang } = useT();
  const c = lang === "en" ? CATEGORIES_EN[kategori] : CATEGORIES[kategori];
  return (
    <>
      <nav className="crumbs" aria-label={t("a_path")}><Link href="/">{t("home_crumb")}</Link><span>/</span><span>{c.title}</span></nav>
      <header className="pagehead">
        <h1 data-rv>{c.title}</h1>
        <p className="muted" data-rv>{c.lead}</p>
        <div className="catnav" data-rv>
          {Object.keys(CATEGORIES).map((k) => (
            <Link key={k} href={`/koleksi/${k}`} aria-current={k === kategori ? "page" : undefined}>{lang === "en" ? CATEGORIES_EN[k].short : CATEGORIES_MS_SHORT[k]}</Link>
          ))}
        </div>
      </header>
    </>
  );
}

export function BrandIndex() {
  const { t, lang } = useT();
  const sorted = [...BRANDS].sort((a, b) => a.name.localeCompare(b.name));
  const letters = [...new Set(sorted.map((b) => b.name[0].toUpperCase()))];
  return (
    <>
      <nav className="crumbs" aria-label={t("a_path")}><Link href="/">{t("home_crumb")}</Link><span>/</span><span>{t("brands_title")}</span></nav>
      <header className="pagehead">
        <h1 data-rv>{t("mega_allbrands")}</h1>
        <p className="muted" data-rv>{t("brands_lead", BRANDS.length)}</p>
        <div className="catnav" data-rv>{letters.map((l) => <a key={l} href={`#h-${l}`}>{l}</a>)}</div>
      </header>
      <div className="brandgrid">
        {sorted.map((b) => {
          const ps = PRODUCTS.filter((p) => p.brand === b.slug);
          return (
            <Link key={b.slug} href={`/jenama/${b.slug}`} className="brandcard" id={`h-${b.name[0].toUpperCase()}`} data-rv>
              <div className="brandcard-imgs">{ps.slice(0, 3).map((p) => <img key={p.slug} src={img(p, 1, true)} alt="" loading="lazy" />)}</div>
              <h3>{b.name}</h3>
              <p className="muted small">{bCountry(b, lang)} · {t("since", b.since)} · {t("products_n", ps.length)}</p>
            </Link>
          );
        })}
      </div>
    </>
  );
}

export function BrandHeroText({ slug }: { slug: string }) {
  const { t, lang } = useT();
  const b = BRANDS.find((x) => x.slug === slug)!;
  return (
    <div>
      <nav className="crumbs" aria-label={t("a_path")}><Link href="/">{t("home_crumb")}</Link><span>/</span><Link href="/jenama">{t("brands_title")}</Link><span>/</span><span>{b.name}</span></nav>
      <p className="kicker" data-rv>{bCountry(b, lang)} · {t("since", b.since)}</p>
      <h1 data-rv>{b.name}</h1>
      <p data-rv>{bBlurb(b, lang)}</p>
    </div>
  );
}
