"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useLenis } from "lenis/react";
import { BRANDS, FAMILIES, PRODUCTS, Product, brandOf, img } from "@/lib/data";
import { pLine } from "@/lib/data-en";
import { useT, type Key } from "@/lib/i18n";
import ProductCard, { Price } from "./ProductCard";
import LazyVideo from "./LazyVideo";
import { IArrow, IShield, ITruck, IGift, IDrop, IPin } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);
ScrollTrigger.config({ ignoreMobileResize: true });
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// Splits a word into masked letters for the rise-in animation.
function Chars({ text }: { text: string }) {
  return (
    <span className="ln" aria-label={text}>
      {[...text].map((c, i) => <span key={i} className="ch" aria-hidden>{c === " " ? " " : c}</span>)}
    </span>
  );
}

/* 1. Hero: a dark film of a perfume bottle, seen through an arch that sits
   right over the bottle. On scroll the hero pins and the arch grows evenly
   (same shape, just bigger) until the film fills the screen. */
const FOCUS_X = 0.766; // where the bottle sits across the video frame (0–1)
const VID_W = 1280, VID_H = 720;

export function Hero() {
  const { t, lang } = useT();
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<ReturnType<typeof useLenis>>(undefined);
  lenisRef.current = useLenis();

  useGSAP(() => {
    const r = root.current!;
    const arch = r.querySelector<HTMLElement>(".hx-arch")!;
    const film = r.querySelector<HTMLElement>(".hx-film")!;
    const video = film.querySelector<HTMLVideoElement>("video")!;
    const ring = r.querySelector<HTMLElement>(".hx-ring")!;
    const mm = gsap.matchMedia();

    mm.add({ desk: "(min-width: 900px)", motion: "(prefers-reduced-motion: no-preference)" }, (ctx) => {
      const { desk, motion } = ctx.conditions as { desk: boolean; motion: boolean };
      const g = { ax: 0, ay: 0, cx: 0, cy: 0, bot: 0, S: 1 };
      const st = { i: motion ? 0.15 : 1, k: 0 }; // i: intro growth from the base, k: scroll growth

      const measure = () => {
        const cs = getComputedStyle(document.documentElement);
        const hd = parseFloat(cs.getPropertyValue("--hd")) || 68, promo = parseFloat(cs.getPropertyValue("--promo")) || 0;
        const W = r.clientWidth, H = r.clientHeight;
        const sc = Math.max(W / VID_W, H / VID_H), vw = VID_W * sc;
        // slide the film sideways (mobile) so the bottle lands where the arch is
        let ox = (W - vw) / 2;
        if (!desk) ox = Math.min(0, Math.max(W - vw, W / 2 - FOCUS_X * vw));
        video.style.objectPosition = vw > W ? `${(ox / (W - vw)) * 100}% 50%` : "50% 50%";
        const w = desk ? Math.min(Math.max(W * 0.26, 290), 440) : W * 0.68;
        const pad = desk ? 56 : 20;
        const cx = Math.min(Math.max(ox + FOCUS_X * vw, desk ? W * 0.56 + w / 2 : w / 2 + pad), W - pad - w / 2);
        const top = hd + H * (desk ? 0.05 : 0.035);
        const bot = desk ? H - promo - H * 0.07 : top + H * 0.44;
        const cy = (top + bot) / 2, R = w / 2;
        // smallest even scale that lets the arch cover the whole screen
        const S = Math.max((2 * Math.max(cx, W - cx)) / w, cy / (cy - (top + R)), (H - cy) / (bot - cy)) * 1.03;
        Object.assign(g, { ax: cx - w / 2, ay: top, cx, cy, bot, S });
        arch.style.width = `${w}px`; arch.style.height = `${bot - top}px`; arch.style.borderRadius = `${R}px ${R}px 0 0`;
        film.style.width = `${W}px`; film.style.height = `${H}px`;
        ring.style.cssText = `left:${cx - w / 2 - 14}px;top:${top - 14}px;width:${w + 28}px;height:${bot - top + 28}px;border-radius:${R + 14}px ${R + 14}px 0 0`;
        r.style.setProperty("--arch-l", `${cx - w / 2}px`);
        draw();
      };

      // Only transforms change per frame (GPU work, no repaint): the arch grows
      // from its base by i, then from its centre by S^k, and the film inside gets
      // the exact inverse so the bottle stays put while the window around it grows.
      const draw = () => {
        const { ax, ay, cx, cy, bot } = g;
        const m = Math.pow(g.S, st.k), i = st.i, s = i * m;
        const tx = s * ax + m * (1 - i) * cx + (1 - m) * cx;
        const ty = s * ay + m * (1 - i) * bot + (1 - m) * cy;
        arch.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${s})`;
        film.style.transform = `translate3d(${-tx / s}px,${-ty / s}px,0) scale(${1 / s})`;
      };

      measure();
      ScrollTrigger.addEventListener("refreshInit", measure);

      if (motion) {
        const delay = document.documentElement.classList.contains("loading") ? 2.3 : 0.25;
        gsap.timeline({ delay })
          .to(arch, { opacity: 1, duration: 0.6, ease: "power1.out" }, 0)
          .to(st, { i: 1, duration: 1.8, ease: "expo.inOut", onUpdate: draw }, 0)
          .fromTo(video, { scale: 1.25 }, { scale: 1, duration: 2.4, ease: "expo.out" }, 0.2)
          .to(".hx .ch", { y: 0, duration: 1.2, stagger: 0.03, ease: "power4.out" }, 0.8)
          .to(".hx [data-in]", { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: "power2.out" }, 1.3);

        // One flick plays the whole transition: scrolling down inside the hero
        // glides to its end, scrolling up glides back to the top.
        const touch = matchMedia("(pointer: coarse)").matches;
        let auto = false, safety: ReturnType<typeof setTimeout> | undefined;
        const glide = (y: number) => {
          const lenis = lenisRef.current;
          if (!lenis) return;
          auto = true;
          clearTimeout(safety);
          safety = setTimeout(() => { auto = false; }, 2200);
          lenis.scrollTo(y, {
            duration: touch ? 1.3 : 1.6, lock: true, force: true,
            easing: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
            onComplete: () => { auto = false; clearTimeout(safety); },
          });
        };

        const heroTl = gsap.timeline({
          scrollTrigger: {
            trigger: r.parentElement, start: 0, end: "bottom bottom", scrub: true, invalidateOnRefresh: true,
            // wheel / trackpad: Lenis glides with input locked
            onUpdate: (self) => {
              if (touch || auto) return;
              const p = self.progress;
              if (self.direction === 1 && p > 0.001 && p < 0.97) glide(self.end);
              else if (self.direction === -1 && p < 0.999 && p > 0.03) glide(0);
            },
            // touch: wait for the finger and its momentum, then glide the rest of the way
            snap: touch ? { snapTo: [0, 1], directional: true, delay: 0.05, duration: { min: 0.6, max: 1.4 }, ease: "power2.inOut", inertia: false } : undefined,
          },
          defaults: { ease: "none" },
        })
          .to(st, { k: 1, ease: "power1.in", onUpdate: draw }, 0)
          .to(".hx-copy", { x: -80, opacity: 0, duration: 0.45 }, 0)
          .to(".hx-ring, .hx-foot", { opacity: 0, duration: 0.25 }, 0)
          .fromTo(".hx-end", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 0.62);

        // Touch: react to the first few pixels of a swipe instead of waiting for
        // it to finish. Inside the hero the native pan is cancelled on the very
        // first touchmove and Lenis plays the glide instead.
        if (touch) {
          let y0 = 0, decided = false;
          const start = (e: TouchEvent) => { y0 = e.touches[0].clientY; decided = false; };
          const move = (e: TouchEvent) => {
            const end = heroTl.scrollTrigger!.end, y = window.scrollY;
            const dy = y0 - e.touches[0].clientY; // > 0: finger goes up, page should go down
            if (auto) { if (e.cancelable) e.preventDefault(); return; }
            const inHero = y < end - 4, atEnd = !inHero && y <= end + 4;
            if (inHero) {
              if (y <= 1 && dy < 0) return;            // top of page: leave pull-to-refresh alone
              if (e.cancelable) e.preventDefault();
              if (!decided && Math.abs(dy) > 6) { decided = true; glide(dy > 0 ? end : 0); }
            } else if (atEnd && dy < 0) {
              if (e.cancelable) e.preventDefault();
              if (!decided && dy < -6) { decided = true; glide(0); }
            }
          };
          window.addEventListener("touchstart", start, { passive: true });
          window.addEventListener("touchmove", move, { passive: false });
          ctx.add(() => () => {
            window.removeEventListener("touchstart", start);
            window.removeEventListener("touchmove", move);
          });
        }
      } else {
        arch.style.opacity = "1";
      }
      return () => ScrollTrigger.removeEventListener("refreshInit", measure);
    });
    return () => mm.revert();
  }, { scope: root, dependencies: [lang], revertOnUpdate: true });

  // The outer section is taller than the screen and the hero sticks inside it
  // (CSS sticky, handled by the browser) — smoother on phones than a JS pin,
  // especially while the address bar collapses on the way down.
  return (
    <section className="hx-wrap">
    <div className="hx" ref={root}>
      <div className="hx-media">
        <div className="hx-arch">
          <div className="hx-film"><LazyVideo src="/video/botol.mp4" poster="/img/mood/botol-poster.webp" eager /></div>
        </div>
      </div>
      <i className="hx-ring" data-in aria-hidden />

      <div className="hx-copy">
        <p className="hx-k" data-in>{t("hero_place")}</p>
        <h1 className="hx-h">
          <Chars text={t("hero_1")} />
          <em><Chars text={t("hero_2")} /></em>
          <Chars text={t("hero_3")} />
        </h1>
        <Link className="link-under hx-cta" data-in href="/koleksi/semua">{t("hero_cta")} <IArrow /></Link>
      </div>

      <div className="hx-foot" data-in>
        <span>{t("hero_count")}</span>
        <span className="hx-scroll">{t("hero_scroll")}<i /></span>
      </div>

      <div className="hx-end">
        <p className="hx-logo">Aruma</p>
        <Link className="btn btn-ghost" href="/koleksi/semua">{t("hero_cta")}</Link>
      </div>
    </div>
    </section>
  );
}

/* 2. Brand names marquee: speeds up with scroll velocity */
export function BrandMarquee() {
  const { t } = useT();
  const track = useRef<HTMLDivElement>(null);
  const speed = useRef(1);
  useLenis(({ velocity }) => { speed.current = 1 + Math.min(6, Math.abs(velocity) * 0.4); });
  useEffect(() => {
    if (reduce()) return;
    const el = track.current!; let x = 0, w = el.scrollWidth / 2, on = false;
    const tick = () => {
      x -= 0.6 * speed.current; speed.current += (1 - speed.current) * 0.06;
      if (-x >= w) x += w;
      el.style.transform = `translate3d(${x}px,0,0)`;
    };
    // only run while on screen; measure the width once (and on resize), not every frame
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === on) return;
      on = e.isIntersecting;
      if (on) gsap.ticker.add(tick); else gsap.ticker.remove(tick);
    });
    io.observe(el);
    const ro = new ResizeObserver(() => { w = el.scrollWidth / 2; });
    ro.observe(el);
    return () => { io.disconnect(); ro.disconnect(); gsap.ticker.remove(tick); };
  }, []);
  const names = BRANDS.map((b) => b.name);
  return (
    <section className="marquee" aria-label={t("a_brands")}>
      <div className="marquee-track" ref={track}>
        {[...names, ...names].map((n, i) => (
          <Link key={i} href={`/jenama/${BRANDS[i % names.length].slug}`} prefetch={false} tabIndex={i >= names.length ? -1 : 0}>{n}<i>✦</i></Link>
        ))}
      </div>
    </section>
  );
}

/* 3. Scent families: pinned, cards slide sideways, background colour follows */
export function Families() {
  const { t } = useT();
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reduce()) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px)", () => {
      const track = root.current!.querySelector<HTMLElement>(".fam-track")!;
      const cards = gsap.utils.toArray<HTMLElement>(".fam", track);
      const dist = () => track.scrollWidth - window.innerWidth + 80;
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: () => "+=" + dist(), scrub: true, pin: true, anticipatePin: 1, invalidateOnRefresh: true } });
      tl.to(track, { x: () => -dist(), ease: "none" });
      cards.forEach((c, i) => {
        tl.to(root.current, { backgroundColor: FAMILIES[i].color, duration: 0.2, ease: "none" }, (i / cards.length) * tl.duration());
      });
    });
    return () => mm.revert();
  }, { scope: root });
  return (
    <section className="fams" ref={root}>
      <div className="wrap fams-head">
        <h2>{t("fam_title_1")} <em>{t("fam_title_2")}</em></h2>
      </div>
      <div className="fam-track">
        {FAMILIES.map((f, i) => {
          const pick = PRODUCTS.filter((p) => p.family === f.slug);
          return (
            <Link key={f.slug} href={`/koleksi/semua?bau=${f.slug}`} className="fam">
              <span className="fam-n">0{i + 1}</span>
              <div className="fam-imgs">
                {pick.slice(0, 2).map((p) => <img key={p.slug} src={img(p, 1, true)} alt="" loading="lazy" />)}
              </div>
              <h3>{f.name}</h3>
              <span className="fam-meta">{t("fam_count", pick.length)} <IArrow /></span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

/* 4. Bestsellers with tabs */
export function Bestsellers() {
  const { t } = useT();
  const [tab, setTab] = useState<"semua" | "wanita" | "lelaki">("semua");
  const list = useMemo(() => [...PRODUCTS].filter((p) => tab === "semua" || p.gender === tab || p.gender === "unisex").sort((a, b) => b.reviews - a.reviews).slice(0, 8), [tab]);
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!grid.current || reduce()) return;
    gsap.fromTo(grid.current.children, { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.05, duration: 0.6, ease: "power3.out", overwrite: true });
  }, [tab]);
  const TABS = { semua: "tab_all", wanita: "tab_women", lelaki: "tab_men" } as const;
  return (
    <section className="sec">
      <div className="wrap">
        <div className="sec-head row">
          <div><h2 data-rv>{t("best_title")}</h2></div>
          <div className="tabs" role="tablist">
            {(["semua", "wanita", "lelaki"] as const).map((k) => (
              <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{t(TABS[k])}</button>
            ))}
          </div>
        </div>
        <div className="grid4" ref={grid}>{list.map((p, i) => <ProductCard key={p.slug} p={p} eager={i < 4} />)}</div>
        <div className="center"><Link className="link-under" href="/koleksi/terlaris">{t("see_all")}</Link></div>
      </div>
    </section>
  );
}

/* 5. Campaign blocks: big image + story + products */
function Campaign({ id, kicker, title, text, media, products, href, flip = false, dark = false }: {
  id: string; kicker: string; title: React.ReactNode; text: string; media: React.ReactNode; products: Product[]; href: string; flip?: boolean; dark?: boolean;
}) {
  const { t } = useT();
  const root = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (reduce()) return;
    gsap.fromTo(root.current!.querySelector(".camp-media > *"), { yPercent: -8, scale: 1.12 }, { yPercent: 8, scale: 1.12, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } });
    gsap.from(root.current!.querySelector(".camp-media"), { clipPath: "inset(12% 12% 12% 12%)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%" } });
  }, { scope: root });
  return (
    <section className={"camp" + (flip ? " flip" : "") + (dark ? " dark" : "")} id={id} ref={root}>
      <div className="camp-media">{media}</div>
      <div className="camp-copy">
        <p className="kicker" data-rv>{kicker}</p>
        <h2 data-rv>{title}</h2>
        <p data-rv>{text}</p>
        <div className="camp-products">
          {products.map((p) => (
            <Link key={p.slug} href={`/produk/${p.slug}`} className="mini" data-rv>
              <img src={img(p, 1, true)} alt="" loading="lazy" />
              <span><small>{brandOf(p).name}</small><b>{p.name}</b><Price p={p} /></span>
            </Link>
          ))}
        </div>
        <Link className="link-under" href={href} data-rv>{t("camp_more")} <IArrow /></Link>
      </div>
    </section>
  );
}

export function Campaigns() {
  const { t } = useT();
  const P = (s: string) => PRODUCTS.find((p) => p.slug === s)!;
  return (
    <>
      <Campaign id="chanel" kicker={t("camp_chanel_k")} title={<>{t("camp_chanel_t1")} <em>{t("camp_chanel_t2")}</em></>}
        text={t("camp_chanel_p")}
        media={<img src="/img/mood/chanel-boutique.webp" alt={t("camp_chanel_alt")} loading="lazy" />}
        products={[P("chanel-no5"), P("chanel-coco-mademoiselle")]} href="/jenama/chanel" />
      <Campaign id="malam" dark flip kicker={t("camp_night_k")} title={<>{t("camp_night_t1")} <em>{t("camp_night_t2")}</em></>}
        text={t("camp_night_p")}
        media={<LazyVideo src="/video/rak.mp4" poster="/img/mood/rak-poster.webp" />}
        products={[P("ysl-black-opium"), P("rabanne-1-million"), P("dior-fahrenheit")]} href="/koleksi/semua?masa=malam" />
    </>
  );
}

/* 6. Scent quiz: four questions, three picks */
const Q: { q: Key; k: string; a: [string, Key][] }[] = [
  { q: "q1", k: "gender", a: [["wanita", "q_women"], ["lelaki", "q_men"], ["any", "q_any"]] },
  { q: "q2", k: "family", a: [["floral", "q_floral"], ["fresh", "q_fresh"], ["woody", "q_woody"], ["amber", "q_amber"], ["gourmand", "q_gourmand"]] },
  { q: "q3", k: "when", a: [["siang", "q_day"], ["malam", "q_night"]] },
  { q: "q4", k: "budget", a: [["300", "q_b1"], ["500", "q_b2"], ["9999", "q_b3"]] },
];

export function Quiz() {
  const { t, lang } = useT();
  const tk = t as (k: Key) => string;
  const [step, setStep] = useState(0);
  const [ans, setAns] = useState<Record<string, string>>({});
  const card = useRef<HTMLDivElement>(null);
  const pick = (k: string, v: string) => {
    const next = { ...ans, [k]: v }; setAns(next);
    if (!card.current || reduce()) { setStep(step + 1); return; }
    gsap.to(card.current, { x: -30, opacity: 0, duration: 0.25, ease: "power2.in", onComplete: () => { setStep(step + 1); gsap.fromTo(card.current, { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: "power3.out" }); } });
  };
  const results = useMemo(() => {
    if (step < Q.length) return [];
    return [...PRODUCTS]
      .map((p) => {
        let s = 0;
        if (ans.gender === "any" || p.gender === ans.gender || p.gender === "unisex") s += 3; else s -= 10;
        if (p.family === ans.family) s += 4;
        if (p.when.includes(ans.when as "siang" | "malam")) s += 2;
        if (p.sizes[0].price <= Number(ans.budget)) s += 2; else s -= 3;
        return { p, s: s + p.rating / 10 };
      })
      .sort((a, b) => b.s - a.s).slice(0, 3).map((x) => x.p);
  }, [step, ans]);
  return (
    <section className="quiz" id="kuiz">
      <div className="wrap quiz-in">
        <div className="quiz-side">
          <h2 data-rv>{t("quiz_t1")} <em>{t("quiz_t2")}</em></h2>
          <div className="quiz-steps" aria-hidden="true">{Q.map((_, i) => <i key={i} className={i < step ? "on" : ""} />)}</div>
        </div>
        <div className="quiz-card" ref={card}>
          {step < Q.length ? (
            <>
              <small className="muted">{t("quiz_q", step + 1, Q.length)}</small>
              <h3 className="serif">{tk(Q[step].q)}</h3>
              <div className="quiz-opts">
                {Q[step].a.map(([v, l]) => <button key={v} onClick={() => pick(Q[step].k, v)}>{tk(l)}<IArrow /></button>)}
              </div>
              {step > 0 && <button className="link-under small" onClick={() => setStep(step - 1)}>{t("quiz_back")}</button>}
            </>
          ) : (
            <>
              <h3 className="serif">{t("quiz_res")}</h3>
              <div className="quiz-res">
                {results.map((p) => (
                  <Link key={p.slug} href={`/produk/${p.slug}`} className="mini">
                    <img src={img(p, 1, true)} alt="" />
                    <span><small>{brandOf(p).name}</small><b>{p.name}</b><em className="muted">{pLine(p, lang)}</em><Price p={p} /></span>
                  </Link>
                ))}
              </div>
              <button className="link-under small" onClick={() => { setAns({}); setStep(0); }}>{t("quiz_again")}</button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* 7. Why Aruma */
export function Why() {
  const { t } = useT();
  const items = [
    { i: <IShield />, k: "why_1" as const },
    { i: <IDrop />, k: "why_2" as const },
    { i: <ITruck />, k: "why_3" as const },
    { i: <IGift />, k: "why_4" as const },
  ];
  return (
    <section className="why">
      <div className="wrap why-grid">
        {items.map((x) => <div key={x.k} data-rv>{x.i}<h3>{t(x.k)}</h3></div>)}
      </div>
    </section>
  );
}

/* 8. Visit the shop */
export function Visit() {
  const { t } = useT();
  return (
    <section className="visit">
      <LazyVideo src="/video/kedai.mp4" poster="/img/mood/kedai-poster.webp" />
      <div className="visit-card" data-rv>
        <h2>{t("visit_t1")} <em>{t("visit_t2")}</em></h2>
        <p><IPin /> Jalan Telawi 3, Bangsar Baru, 59100 Kuala Lumpur</p>
        <Link className="link-under" href="/kedai">{t("visit_link")}</Link>
      </div>
    </section>
  );
}
