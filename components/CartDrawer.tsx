"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { brandOf, img, rm } from "@/lib/data";
import { FREE_SHIP, SAMPLES, totals, useShop } from "@/lib/store";
import { useMounted } from "@/lib/hooks";
import { IX, IPlus, IMinus, IGift, ITruck } from "./Icons";
import { useT } from "@/lib/i18n";

export function ShipBar({ sub }: { sub: number }) {
  const { t } = useT();
  const left = Math.max(0, FREE_SHIP - sub);
  return (
    <div className="shipbar">
      <p><ITruck />{left > 0 ? t("ship_left", rm(left)) : t("ship_free")}</p>
      <i><span style={{ width: Math.min(100, (sub / FREE_SHIP) * 100) + "%" }} /></i>
    </div>
  );
}

export function SamplePicker() {
  const { t } = useT();
  const { samples, toggleSample } = useShop();
  return (
    <div className="samples">
      <p>{t("samples_pick")} <small>{samples.length}/3</small></p>
      <div className="chips">
        {SAMPLES.map((s) => (
          <button key={s} aria-pressed={samples.includes(s)} onClick={() => toggleSample(s)} disabled={!samples.includes(s) && samples.length >= 3}>{s}</button>
        ))}
      </div>
    </div>
  );
}

export function LineItem({ it, compact = false }: { it: ReturnType<typeof totals>["items"][number]; compact?: boolean }) {
  const { t } = useT();
  const { setQty, remove } = useShop();
  return (
    <div className="li" data-li>
      <Link href={`/produk/${it.slug}`} className="li-img"><img src={img(it.p, 1, true)} alt="" /></Link>
      <div className="li-info">
        <small>{brandOf(it.p).name}</small>
        <Link href={`/produk/${it.slug}`}><b>{it.p.name}</b></Link>
        <span className="muted">{it.p.type} · {it.ml} ml</span>
        <div className="li-row">
          <div className="qty">
            <button onClick={() => setQty(it.slug, it.ml, it.qty - 1)} aria-label={t("a_less")}><IMinus /></button>
            <span>{it.qty}</span>
            <button onClick={() => setQty(it.slug, it.ml, it.qty + 1)} aria-label={t("a_more")}><IPlus /></button>
          </div>
          {!compact && <button className="link-under small" onClick={() => remove(it.slug, it.ml)}>{t("remove")}</button>}
          <b className="li-price">{rm(it.unit * it.qty)}</b>
        </div>
      </div>
    </div>
  );
}

export default function CartDrawer() {
  const { t: tr } = useT();
  const mounted = useMounted();
  const { lines, cartOpen, openCart, gift, setGift, voucher } = useShop();
  const t = totals(mounted ? lines : [], gift, voucher);
  const panel = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const r = root.current, p = panel.current; if (!r || !p) return;
    if (cartOpen) {
      r.hidden = false;
      gsap.timeline()
        .fromTo(r.querySelector(".drawer-shade"), { opacity: 0 }, { opacity: 1, duration: 0.3 })
        .fromTo(p, { xPercent: 100 }, { xPercent: 0, duration: 0.55, ease: "power4.out" }, 0)
        .fromTo(p.querySelectorAll("[data-li]"), { x: 40, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.06, duration: 0.45, ease: "power3.out" }, 0.2);
    } else if (!r.hidden) {
      gsap.timeline({ onComplete: () => { r.hidden = true; } })
        .to(p, { xPercent: 100, duration: 0.4, ease: "power3.in" })
        .to(r.querySelector(".drawer-shade"), { opacity: 0, duration: 0.25 }, 0.1);
    }
  }, [cartOpen]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && openCart(false);
    addEventListener("keydown", k); return () => removeEventListener("keydown", k);
  }, [openCart]);

  return (
    <div className="drawer" ref={root} hidden role="dialog" aria-modal="true" aria-label={tr("bag")}>
      <button className="drawer-shade" onClick={() => openCart(false)} aria-label={tr("a_close")} tabIndex={-1} />
      <aside className="drawer-panel" ref={panel} data-lenis-prevent>
        <div className="drawer-head">
          <h3>{tr("bag")} <small>({t.count})</small></h3>
          <button onClick={() => openCart(false)} aria-label={tr("a_close")}><IX /></button>
        </div>
        {t.items.length === 0 ? (
          <div className="drawer-empty">
            <p className="serif">{tr("bag_empty")}</p>
            <Link className="btn" href="/koleksi/terlaris" onClick={() => openCart(false)}>{tr("bag_empty_cta")}</Link>
          </div>
        ) : (
          <>
            <ShipBar sub={t.sub - t.off} />
            <div className="drawer-items">{t.items.map((it) => <LineItem key={it.slug + it.ml} it={it} />)}</div>
            <SamplePicker />
            <label className="giftrow"><input type="checkbox" checked={gift} onChange={(e) => setGift(e.target.checked)} /><IGift /> {tr("gift_wrap")} <b>+RM5</b></label>
            <div className="drawer-foot">
              <div className="sumrow"><span>{tr("subtotal")}</span><b>{rm(t.sub)}</b></div>
              {t.off > 0 && <div className="sumrow"><span>{tr("voucher")} {voucher}</span><b>−{rm(t.off)}</b></div>}
              <p className="muted small">{tr("bag_note")}</p>
              <Link className="btn btn-dark btn-block" href="/checkout" onClick={() => openCart(false)}>{tr("checkout")} · {rm(t.sub - t.off + t.wrap)}</Link>
              <Link className="btn btn-line btn-block" href="/bakul" onClick={() => openCart(false)}>{tr("view_bag")}</Link>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
