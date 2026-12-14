"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useLenis } from "lenis/react";
import { BRANDS, PRODUCTS, img, brandOf } from "@/lib/data";
import { useShop } from "@/lib/store";
import { useMounted } from "@/lib/hooks";
import { IBag, IHeart, ISearch, IUser, IMenu, IX } from "./Icons";
import { useLang, useT, type Key } from "@/lib/i18n";

const MENU = [
  { label: "nav_women", href: "/koleksi/wanita", mega: "wanita" },
  { label: "nav_men", href: "/koleksi/lelaki", mega: "lelaki" },
  { label: "nav_unisex", href: "/koleksi/unisex" },
  { label: "nav_brands", href: "/jenama", mega: "jenama" },
  { label: "nav_new", href: "/koleksi/baru" },
  { label: "nav_sale", href: "/koleksi/sale", sale: true },
] as const;

export function LangSwitch() {
  const { lang } = useT();
  const setLang = useLang((s) => s.setLang);
  return (
    <span className="lang" role="group" aria-label="Language / Bahasa">
      <button aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
      <i>/</i>
      <button aria-pressed={lang === "ms"} onClick={() => setLang("ms")}>BM</button>
    </span>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  const { t } = useT();
  return (
    <Link href="/" className={"logo" + (light ? " light" : "")} aria-label={t("a_home")}>
      <svg viewBox="0 0 24 32" aria-hidden="true"><path d="M12 2C12 2 4 12 4 19a8 8 0 0 0 16 0C20 12 12 2 12 2Z" fill="none" stroke="currentColor" strokeWidth="1.3" /><path d="M12 13c0 0-3 3.5-3 6a3 3 0 0 0 6 0c0-2.5-3-6-3-6Z" fill="currentColor" opacity=".25" /></svg>
      <span>Aruma</span>
    </Link>
  );
}

function Mega({ kind, close }: { kind: string; close: () => void }) {
  const { t } = useT();
  if (kind === "jenama") {
    return (
      <div className="mega-in wrap">
        <div className="mega-brands">
          {BRANDS.slice().sort((a, b) => a.name.localeCompare(b.name)).map((b) => (
            <Link key={b.slug} href={`/jenama/${b.slug}`} onClick={close}>{b.name}<small>{PRODUCTS.filter((p) => p.brand === b.slug).length}</small></Link>
          ))}
        </div>
        <Link href="/jenama" className="mega-all" onClick={close}>{t("mega_allbrands")}</Link>
      </div>
    );
  }
  const g = kind as "wanita" | "lelaki";
  const picks = PRODUCTS.filter((p) => p.gender === g).slice(0, 3);
  return (
    <div className="mega-in wrap">
      <div className="mega-cols">
        <div>
          <h4>{t("mega_shopby")}</h4>
          <Link href={`/koleksi/${g}`} onClick={close}>{t("mega_all", t(g === "wanita" ? "g_wanita" : "g_lelaki"))}</Link>
          <Link href="/koleksi/terlaris" onClick={close}>{t("nav_bestsellers")}</Link>
          <Link href="/koleksi/baru" onClick={close}>{t("mega_new")}</Link>
          <Link href="/koleksi/sale" onClick={close}>{t("nav_sale")}</Link>
        </div>
        <div>
          <h4>{t("mega_family")}</h4>
          {["floral", "fresh", "woody", "amber", "gourmand"].map((f) => (
            <Link key={f} href={`/koleksi/${g}?bau=${f}`} onClick={close} style={{ textTransform: "capitalize" }}>{f}</Link>
          ))}
        </div>
        <div>
          <h4>{t("mega_brands")}</h4>
          {[...new Set(PRODUCTS.filter((p) => p.gender === g).map((p) => p.brand))].slice(0, 6).map((s) => (
            <Link key={s} href={`/jenama/${s}`} onClick={close}>{BRANDS.find((b) => b.slug === s)!.name}</Link>
          ))}
        </div>
      </div>
      <div className="mega-picks">
        {picks.map((p) => (
          <Link key={p.slug} href={`/produk/${p.slug}`} onClick={close} className="mega-pick">
            <img src={img(p, 1, true)} alt="" loading="lazy" />
            <small>{brandOf(p).name}</small>
            <b>{p.name}</b>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const { t } = useT();
  const tk = t as (k: Key) => string;
  const mounted = useMounted();
  const { lines, wish, pulse, openCart, openSearch } = useShop();
  const count = mounted ? lines.reduce((n, l) => n + l.qty, 0) : 0;
  const [mega, setMega] = useState<string | null>(null);
  const [solid, setSolid] = useState(false);
  const [hide, setHide] = useState(false);
  const [mobile, setMobile] = useState(false);
  const path = usePathname();
  const [inHero, setInHero] = useState(true);
  const overHero = path === "/" && inHero && !mega;
  const badge = useRef<HTMLSpanElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useLenis(({ scroll, direction }) => {
    setSolid(scroll > 40);
    setInHero(scroll < window.innerHeight * 2.15);
    setHide(scroll > 400 && direction === 1);
  });
  useEffect(() => { setMega(null); setMobile(false); }, [path]);
  useEffect(() => {
    if (pulse && badge.current) gsap.fromTo(badge.current, { scale: 1.6 }, { scale: 1, duration: 0.5, ease: "back.out(3)" });
  }, [pulse]);

  const enter = (k?: string) => { clearTimeout(timer.current); setMega(k ?? null); };
  const leave = () => { timer.current = setTimeout(() => setMega(null), 160); };

  return (
    <>
      <div className="promo" role="region" aria-label={t("a_promo")}>
        <p>{t("promo")}</p>
      </div>
      <header className={"hd" + (overHero ? " over" : "") + (hide && !mega ? " hide" : "")} onMouseLeave={leave}>
        <div className="hd-row wrap">
          <button className="hd-burger" aria-label={t("a_menu")} onClick={() => setMobile(true)}><IMenu /></button>
          <Logo light={overHero} />
          <nav className="hd-nav" aria-label="Utama">
            {MENU.map((m) => (
              <Link key={m.label} href={m.href} className={("sale" in m ? "is-sale " : "") + (mega && "mega" in m && m.mega === mega ? "on" : "")}
                onMouseEnter={() => enter("mega" in m ? m.mega : undefined)} onFocus={() => enter("mega" in m ? m.mega : undefined)}>
                {tk(m.label)}
              </Link>
            ))}
          </nav>
          <div className="hd-icons">
            <LangSwitch />
            <button onClick={() => openSearch(true)} aria-label={t("a_search")}><ISearch /></button>
            <Link href="/akaun" aria-label={t("a_account")} className="hide-sm"><IUser /></Link>
            <Link href="/wishlist" aria-label={t("a_wishlist")} className="hd-ic"><IHeart />{mounted && wish.length > 0 && <span className="dot">{wish.length}</span>}</Link>
            <button onClick={() => openCart(true)} aria-label={t("a_bag", count)} className="hd-ic" data-bag><IBag /><span ref={badge} className={"dot" + (count ? "" : " zero")}>{count}</span></button>
          </div>
        </div>
        <div className={"mega" + (mega ? " open" : "")} onMouseEnter={() => enter(mega ?? undefined)}>
          {mega && <Mega kind={mega} close={() => setMega(null)} />}
        </div>
      </header>
      {mega && <div className="mega-shade" onMouseEnter={() => setMega(null)} />}

      <div className={"mnav" + (mobile ? " open" : "")} aria-hidden={!mobile}>
        <div className="mnav-top"><Logo /><button onClick={() => setMobile(false)} aria-label={t("a_close")}><IX /></button></div>
        <nav>
          {MENU.map((m) => <Link key={m.label} href={m.href} className={"sale" in m ? "is-sale" : ""}>{tk(m.label)}</Link>)}
          <Link href="/koleksi/terlaris">{t("nav_bestsellers")}</Link>
        </nav>
        <div className="mnav-foot">
          <Link href="/akaun">{t("nav_signin")}</Link><Link href="/kedai">{t("nav_store")}</Link><Link href="/bantuan">{t("nav_help")}</Link><LangSwitch />
        </div>
      </div>
    </>
  );
}
