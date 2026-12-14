"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FAMILIES, PRODUCTS, brandOf, img, priceOf, productBySlug, rm } from "@/lib/data";
import { FREE_SHIP, useShop } from "@/lib/store";
import { useMounted } from "@/lib/hooks";
import { flyToBag } from "@/lib/fly";
import Rail from "./Rail";
import { useT, type Key } from "@/lib/i18n";
import { pAbout, pLine, pNotes, pSeason } from "@/lib/data-en";
import { IChev, IChevL, IHeart, IMinus, IMoon, IPlus, IShield, ISun, ITruck, IGift, IX, IPlay } from "./Icons";

gsap.registerPlugin(ScrollTrigger);


export default function ProductView({ slug }: { slug: string }) {
  const p = productBySlug(slug)!;
  const b = brandOf(p);
  const fam = FAMILIES.find((f) => f.slug === p.family)!;
  const router = useRouter();
  const { t, lang, arr } = useT();
  const notes = pNotes(p, lang);
  const mounted = useMounted();
  const { add, openCart, wish, toggleWish, seen, recent } = useShop();
  const [ml, setMl] = useState(p.sizes[0].ml);
  const [qty, setQty] = useState(1);
  const [shot, setShot] = useState(1);
  const [lb, setLb] = useState(false);
  const [open, setOpen] = useState<string | null>("tentang");
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLImageElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState(false);

  const size = p.sizes.find((s) => s.ml === ml)!;
  const now = priceOf(size, p);
  const liked = mounted && wish.includes(p.slug);
  const shots = Array.from({ length: Math.max(1, p.images) }, (_, i) => i + 1);

  useEffect(() => { seen(p.slug); }, [p.slug, seen]);

  // Mobile sticky buy bar shows once the main buy button scrolls away.
  useEffect(() => {
    const el = buyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setBar(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!lb) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLb(false);
      if (e.key === "ArrowRight") setShot((s) => (s % shots.length) + 1);
      if (e.key === "ArrowLeft") setShot((s) => ((s - 2 + shots.length) % shots.length) + 1);
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [lb, shots.length]);

  useGSAP(() => {
    gsap.from(".pdp-info > *", { y: 24, opacity: 0, duration: 0.8, stagger: 0.06, ease: "power3.out", delay: 0.35 });
    gsap.from(".pdp-main img", { scale: 1.12, duration: 1.6, ease: "power3.out", delay: 0.2 });

    // Scent pyramid: tiers grow in one after another while scrolling.
    gsap.from(".pyr-tier", {
      scrollTrigger: { trigger: ".pyr", start: "top 75%" },
      clipPath: "inset(0 50% 0 50%)", opacity: 0, duration: 0.9, stagger: 0.18, ease: "power3.out",
    });
    gsap.from(".pyr-notes span", {
      scrollTrigger: { trigger: ".pyr", start: "top 70%" },
      y: 14, opacity: 0, duration: 0.5, stagger: 0.04, delay: 0.4,
    });
    gsap.utils.toArray<HTMLElement>(".meter-fill").forEach((el) => {
      gsap.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 85%" } });
    });
  }, { scope: root, dependencies: [p.slug] });

  // Crossfade when the shot changes.
  useEffect(() => {
    if (main.current) gsap.fromTo(main.current, { opacity: 0.2, scale: 1.03 }, { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" });
  }, [shot]);

  const addToBag = async () => {
    await flyToBag(main.current);
    add(p.slug, ml, qty);
    openCart(true);
  };
  const buyNow = () => { add(p.slug, ml, qty); router.push("/checkout"); };

  const similar = PRODUCTS.filter((x) => x.slug !== p.slug && (x.family === p.family || x.brand === p.brand)).slice(0, 8);
  const recentItems = mounted ? recent.filter((s) => s !== p.slug).map((s) => productBySlug(s)).filter((x): x is NonNullable<typeof x> => !!x) : [];

  return (
    <div ref={root} className="pdp-wrap">
      <nav className="crumbs wrap" aria-label={t("a_path")}>
        <Link href="/">{t("home_crumb")}</Link><IChev />
        <Link href={`/koleksi/${p.gender}`}>{t(("nav_" + (p.gender === "wanita" ? "women" : p.gender === "lelaki" ? "men" : "unisex")) as Key)}</Link><IChev />
        <Link href={`/jenama/${b.slug}`}>{b.name}</Link><IChev />
        <span aria-current="page">{p.name}</span>
      </nav>

      <section className="pdp wrap">
        <div className="pdp-gallery">
          <div className="pdp-thumbs">
            {shots.map((n) => (
              <button key={n} className={n === shot ? "on" : ""} onClick={() => setShot(n)} aria-label={t("photo_n", n)}>
                <img src={img(p, n, true)} alt="" width={600} height={750} />
              </button>
            ))}
          </div>
          <button className="pdp-main" onClick={() => setLb(true)} aria-label={t("enlarge")}>
            <img ref={main} src={img(p, shot)} alt={`${b.name} ${p.name}, ${t("photo_n", shot)}`} width={1200} height={1500} />
            <span className="pdp-zoom">{t("click_enlarge")}</span>
            <div className="card-tags">
              {p.sale && <span className="tag tag-sale">−{p.sale}%</span>}
              {p.tag && <span className="tag">{t(("tag_" + p.tag) as Key)}</span>}
            </div>
          </button>
          {shots.length > 1 && (
            <div className="pdp-dots" aria-hidden>
              {shots.map((n) => <i key={n} className={n === shot ? "on" : ""} />)}
            </div>
          )}
        </div>

        <div className="pdp-info">
          <Link href={`/jenama/${b.slug}`} className="pdp-brand">{b.name}</Link>
          <h1>{p.name}</h1>
          <p className="pdp-type">{p.type} · {fam.name} · {p.year}</p>
          <p className="pdp-line">{pLine(p, lang)}</p>

          <div className="pdp-price">
            {p.sale ? <><b className="sale">{rm(now)}</b><s>{rm(size.price)}</s><span className="tag tag-sale">{t("save", rm(Math.round((size.price - now) * 100) / 100))}</span></> : <b>{rm(now)}</b>}
          </div>

          <fieldset className="sizes">
            <legend>{t("size")}</legend>
            {p.sizes.map((s) => (
              <label key={s.ml} className={s.ml === ml ? "on" : ""}>
                <input type="radio" name="size" checked={s.ml === ml} onChange={() => setMl(s.ml)} />
                <b>{s.ml} ml</b>
                <small>{rm(priceOf(s, p))}</small>
              </label>
            ))}
          </fieldset>

          <div className="pdp-buy" ref={buyRef}>
            <div className="qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label={t("a_less")}><IMinus /></button>
              <span aria-live="polite">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(9, q + 1))} aria-label={t("a_more")}><IPlus /></button>
            </div>
            <button className="btn btn-dark grow" onClick={addToBag}>{t("add_to_bag", rm(Math.round(now * qty * 100) / 100))}</button>
            <button className={"btn-icon" + (liked ? " on" : "")} onClick={() => toggleWish(p.slug)} aria-pressed={liked} aria-label={t("a_wishlist")}><IHeart /></button>
          </div>
          <button className="btn btn-line wide" onClick={buyNow}>{t("buy_now")}</button>

          <ul className="perks">
            <li><IShield /><span>{t("authentic")}</span></li>
            <li><ITruck /><span>{now >= FREE_SHIP ? t("free_ship") : t("ship_13")}</span></li>
            <li><IGift /><span>{t("free_samples")}</span></li>
          </ul>

          <div className="acc">
            {[
              { k: "tentang", t: t("about_t"), c: <p>{pAbout(p, lang)}</p> },
              { k: "nota", t: t("notes_t"), c: <dl className="notes-dl"><dt>{t("top")}</dt><dd>{notes.top.join(", ")}</dd><dt>{t("heart")}</dt><dd>{notes.heart.join(", ")}</dd><dt>{t("base")}</dt><dd>{notes.base.join(", ")}</dd></dl> },
              { k: "hantar", t: t("ship_t"), c: <p>{t("ship_p")} <Link href="/bantuan#pemulangan">{t("read_policy")}</Link>.</p> },
            ].map((a) => (
              <div key={a.k} className={"acc-item" + (open === a.k ? " open" : "")}>
                <button onClick={() => setOpen(open === a.k ? null : a.k)} aria-expanded={open === a.k}>{a.t}<IPlus /></button>
                <div className="acc-body"><div>{a.c}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="scent" style={{ "--fam": fam.color } as React.CSSProperties}>
        <div className="wrap scent-in">
          <div className="scent-head" data-rv>
            <h2>{t("notes_title_1")} <em>{t("notes_title_2")}</em></h2>
          </div>
          <div className="pyr">
            {([[t("top"), t("top_w"), notes.top], [t("heart"), t("heart_w"), notes.heart], [t("base"), t("base_w"), notes.base]] as const).map(([t, w, n], i) => (
              <div key={t} className={`pyr-tier t${i}`}>
                <div className="pyr-label"><b>{t}</b><small>{w}</small></div>
                <div className="pyr-notes">{n.map((x) => <span key={x}>{x}</span>)}</div>
              </div>
            ))}
          </div>
          <div className="meters" data-rv>
            <div className="meter"><span>{t("longevity")}</span><div className="meter-bar"><i className="meter-fill" style={{ width: `${p.longevity * 20}%` }} /></div><small>{arr("lon")[p.longevity]}</small></div>
            <div className="meter"><span>{t("sillage")}</span><div className="meter-bar"><i className="meter-fill" style={{ width: `${p.sillage * 20}%` }} /></div><small>{arr("sil")[p.sillage]}</small></div>
            <div className="when">
              <span className={p.when.includes("siang") ? "on" : ""}><ISun /> {t("day")}</span>
              <span className={p.when.includes("malam") ? "on" : ""}><IMoon /> {t("night")}</span>
              <span className="season">{pSeason(p, lang)}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="howto wrap">
        <div className="howto-vid" data-rv>
          {playing
            ? <video src="/video/semburan.mp4" autoPlay muted loop playsInline />
            : <button onClick={() => setPlaying(true)} aria-label={t("play")}><img src="/img/mood/semburan-poster.webp" alt="" /><span className="play"><IPlay /></span></button>}
        </div>
        <div className="howto-txt" data-rv>
          <h2>{t("howto_1")} <em>{t("howto_2")}</em></h2>
        </div>
      </section>


      {similar.length > 0 && <Rail kicker={t("maybe_k")} title={t("maybe")} items={similar} />}
      {recentItems.length > 0 && <Rail kicker={t("recent_k")} title={t("recent")} items={recentItems} />}

      <div className={"mbar" + (bar ? " show" : "")} aria-hidden={!bar}>
        <img src={img(p, 1, true)} alt="" width={600} height={750} />
        <div><b>{p.name}</b><small>{ml} ml · {rm(now)}</small></div>
        <button className="btn btn-dark" onClick={addToBag} tabIndex={bar ? 0 : -1}>{t("add_short")}</button>
      </div>

      {lb && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={t("gallery")} onClick={() => setLb(false)}>
          <button className="lb-x" aria-label={t("a_close")}><IX /></button>
          <img src={img(p, shot)} alt={`${b.name} ${p.name}`} onClick={(e) => e.stopPropagation()} />
          {shots.length > 1 && (
            <div className="lb-nav" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setShot((s) => ((s - 2 + shots.length) % shots.length) + 1)} aria-label={t("a_prev")}><IChevL /></button>
              <span>{shot} / {shots.length}</span>
              <button onClick={() => setShot((s) => (s % shots.length) + 1)} aria-label={t("a_next")}><IChev /></button>
            </div>
          )}
          <small className="lb-credit">{t("photo_credit")} <Link href="/kredit">{t("see_credits")}</Link></small>
        </div>
      )}
    </div>
  );
}
