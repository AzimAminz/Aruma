"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { brandOf, img, rm } from "@/lib/data";
import { totals, useShop } from "@/lib/store";
import { useMounted } from "@/lib/hooks";
import { Logo } from "@/components/Header";
import { ICheck, ILock } from "@/components/Icons";
import { useT, type Key } from "@/lib/i18n";

const STATES = ["Johor", "Kedah", "Kelantan", "Melaka", "Negeri Sembilan", "Pahang", "Perak", "Perlis", "Pulau Pinang", "Sabah", "Sarawak", "Selangor", "Terengganu", "W.P. Kuala Lumpur", "W.P. Labuan", "W.P. Putrajaya"];
const BANKS = ["Maybank2u", "CIMB Clicks", "Public Bank", "RHB Now", "Bank Islam", "Hong Leong Connect"];

type Addr = { name: string; phone: string; email: string; line: string; city: string; postcode: string; state: string };

export default function Checkout() {
  const mounted = useMounted();
  const router = useRouter();
  const { t: tr } = useT();
  const { lines, gift, voucher, samples, clear } = useShop();
  const [step, setStep] = useState(1);
  const [express, setExpress] = useState(false);
  const [pay, setPay] = useState("fpx");
  const [bank, setBank] = useState(BANKS[0]);
  const [busy, setBusy] = useState(false);
  const [a, setA] = useState<Addr>({ name: "", phone: "", email: "", line: "", city: "", postcode: "", state: "Selangor" });
  const [errs, setErrs] = useState<Partial<Record<keyof Addr, string>>>({});
  const body = useRef<HTMLDivElement>(null);
  const t = totals(mounted ? lines : [], gift, voucher, express);

  useEffect(() => {
    if (body.current) gsap.fromTo(body.current, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" });
  }, [step]);

  useEffect(() => { if (mounted && lines.length === 0 && !busy) router.replace("/bakul"); }, [mounted, lines.length, busy, router]);

  const f = (k: keyof Addr) => ({
    value: a[k], "aria-invalid": !!errs[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setA({ ...a, [k]: e.target.value }),
  });

  const check = () => {
    const e: typeof errs = {};
    if (a.name.trim().length < 3) e.name = tr("e_name");
    if (!/^(\+?6?01)[0-9-\s]{7,11}$/.test(a.phone.trim())) e.phone = tr("e_phone");
    if (!/^\S+@\S+\.\S+$/.test(a.email)) e.email = tr("e_email");
    if (a.line.trim().length < 5) e.line = tr("e_addr");
    if (!a.city.trim()) e.city = tr("e_city");
    if (!/^\d{5}$/.test(a.postcode)) e.postcode = tr("e_post");
    setErrs(e);
    if (Object.keys(e).length === 0) setStep(2);
  };

  const place = () => {
    setBusy(true);
    const id = "AR" + Date.now().toString().slice(-7);
    sessionStorage.setItem("aruma-order", JSON.stringify({ id, total: t.total, name: a.name.split(" ")[0], count: t.count, express, items: t.items.map((i) => ({ slug: i.slug, ml: i.ml, qty: i.qty })) }));
    setTimeout(() => { clear(); router.push("/checkout/berjaya"); }, 1600);
  };

  return (
    <div className="co">
      <header className="co-hd wrap">
        <Logo />
        <span className="muted"><ILock /> {tr("secure")}</span>
      </header>
      <div className="wrap co-grid">
        <div>
          <ol className="steps">
            {(["st_addr", "st_ship", "st_pay"] as Key[]).map((s, i) => (
              <li key={s} className={step > i + 1 ? "done" : step === i + 1 ? "on" : ""}>
                <button disabled={step <= i + 1} onClick={() => setStep(i + 1)}>{step > i + 1 ? <ICheck /> : <span>{i + 1}</span>}{tr(s as "st_addr")}</button>
              </li>
            ))}
          </ol>

          <div ref={body} className="co-body">
            {step === 1 && (
              <form onSubmit={(e) => { e.preventDefault(); check(); }} noValidate className="form">
                <h2>{tr("where")}</h2>
                <label className="span2">{tr("f_name")}<input autoComplete="name" {...f("name")} />{errs.name && <small className="err">{errs.name}</small>}</label>
                <label>{tr("f_phone")}<input type="tel" autoComplete="tel" placeholder="012-345 6789" {...f("phone")} />{errs.phone && <small className="err">{errs.phone}</small>}</label>
                <label>{tr("f_email")}<input type="email" autoComplete="email" {...f("email")} />{errs.email && <small className="err">{errs.email}</small>}</label>
                <label className="span2">{tr("f_addr")}<input autoComplete="street-address" placeholder={tr("f_addr_ph")} {...f("line")} />{errs.line && <small className="err">{errs.line}</small>}</label>
                <label>{tr("f_post")}<input inputMode="numeric" maxLength={5} autoComplete="postal-code" {...f("postcode")} />{errs.postcode && <small className="err">{errs.postcode}</small>}</label>
                <label>{tr("f_city")}<input autoComplete="address-level2" {...f("city")} />{errs.city && <small className="err">{errs.city}</small>}</label>
                <label className="span2">{tr("f_state")}<select {...f("state")}>{STATES.map((s) => <option key={s}>{s}</option>)}</select></label>
                <button className="btn btn-dark span2">{tr("continue")}</button>
              </form>
            )}

            {step === 2 && (
              <div className="form">
                <h2>{tr("ship_method")}</h2>
                <div className="span2 opts">
                  <label className={"opt" + (!express ? " on" : "")}>
                    <input type="radio" checked={!express} onChange={() => setExpress(false)} />
                    <span><b>{tr("ship_std")}</b><small>{["Sabah", "Sarawak", "W.P. Labuan"].includes(a.state) ? tr("ship_days_east") : tr("ship_days")}</small></span>
                    <em>{t.sub - t.off >= 150 ? tr("free") : "RM8"}</em>
                  </label>
                  <label className={"opt" + (express ? " on" : "")}>
                    <input type="radio" checked={express} onChange={() => setExpress(true)} />
                    <span><b>{tr("ship_exp")}</b><small>{tr("ship_exp_d")}</small></span>
                    <em>+RM15</em>
                  </label>
                </div>
                <div className="span2 addr-box"><small className="muted">{tr("ship_to")}</small><p>{a.name}, {a.phone}<br />{a.line}, {a.postcode} {a.city}, {a.state}</p><button className="link-under small" onClick={() => setStep(1)}>{tr("change")}</button></div>
                <button className="btn btn-dark span2" onClick={() => setStep(3)}>{tr("to_pay")}</button>
              </div>
            )}

            {step === 3 && (
              <div className="form">
                <h2>{tr("st_pay")}</h2>
                <div className="span2 opts">
                  {[["fpx", tr("pay_fpx")], ["card", tr("pay_card")], ["tng", tr("pay_tng")]].map(([k, l]) => (
                    <label key={k} className={"opt" + (pay === k ? " on" : "")}>
                      <input type="radio" checked={pay === k} onChange={() => setPay(k)} /><span><b>{l}</b></span>
                    </label>
                  ))}
                </div>
                {pay === "fpx" && <label className="span2">{tr("bank")}<select value={bank} onChange={(e) => setBank(e.target.value)}>{BANKS.map((b) => <option key={b}>{b}</option>)}</select></label>}
                {pay === "card" && <p className="span2 muted">{tr("pay_card_note")}</p>}
                {pay === "tng" && <p className="span2 muted">{tr("pay_tng_note")}</p>}
                <p className="span2 demo-box">{tr("demo_pay")}</p>
                <button className="btn btn-dark span2" onClick={place} disabled={busy}>{busy ? tr("processing") : tr("pay_n", rm(t.total))}</button>
              </div>
            )}
          </div>
        </div>

        <aside className="summary co-sum">
          <h2>{tr("your_order")}</h2>
          {t.items.map((it) => (
            <div key={it.slug + it.ml} className="co-li">
              <span className="co-img"><img src={img(it.p, 1, true)} alt="" /><i>{it.qty}</i></span>
              <span><small>{brandOf(it.p).name}</small><b>{it.p.name}</b><small>{it.ml} ml</small></span>
              <b>{rm(it.unit * it.qty)}</b>
            </div>
          ))}
          {samples.length > 0 && <p className="muted small">{tr("samples")}: {samples.join(", ")}</p>}
          <dl className="sum">
            <dt>{tr("subtotal")}</dt><dd>{rm(t.sub)}</dd>
            {t.off > 0 && <><dt>{tr("voucher")} {voucher}</dt><dd>−{rm(t.off)}</dd></>}
            <dt>{tr("delivery")}</dt><dd>{t.ship === 0 ? tr("free") : rm(t.ship)}</dd>
            {t.wrap > 0 && <><dt>{tr("gift")}</dt><dd>{rm(t.wrap)}</dd></>}
            <dt className="tot">{tr("total")}</dt><dd className="tot">{rm(t.total)}</dd>
          </dl>
        </aside>
      </div>
    </div>
  );
}
