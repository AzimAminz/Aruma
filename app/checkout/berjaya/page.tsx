"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { rm } from "@/lib/data";
import { useT } from "@/lib/i18n";

type Order = { id: string; total: number; name: string; count: number; express: boolean };

export default function Berjaya() {
  const [o, setO] = useState<Order | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const { t, lang } = useT();

  useEffect(() => {
    const raw = sessionStorage.getItem("aruma-order");
    if (raw) setO(JSON.parse(raw));
  }, []);

  useEffect(() => {
    if (!root.current) return;
    const tl = gsap.timeline();
    tl.fromTo(".ok-ring", { strokeDashoffset: 190 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" })
      .fromTo(".ok-tick", { strokeDashoffset: 40 }, { strokeDashoffset: 0, duration: 0.4, ease: "power2.out" })
      .from(".ok > *:not(svg)", { y: 20, opacity: 0, stagger: 0.08, duration: 0.6, ease: "power3.out" }, "-=0.2");
    return () => { tl.kill(); };
  }, [o]);

  const eta = new Date(Date.now() + (o?.express ? 1 : 3) * 86400000).toLocaleDateString(lang === "en" ? "en-MY" : "ms-MY", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div ref={root} className="wrap page-pad">
      <div className="ok">
        <svg viewBox="0 0 64 64" width="72" height="72" aria-hidden>
          <circle className="ok-ring" cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="190" />
          <path className="ok-tick" d="m20 33 8 8 16-17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeDasharray="40" />
        </svg>
        <small className="kicker">{t("order_n", o?.id ?? "")}</small>
        <h1>{t("thanks", o?.name ?? "")}</h1>
        <p>{t("order_got", o ? ` (${t("items_n", o.count)}, ${rm(o.total)})` : "", eta)}</p>
        <p className="demo-box">{t("demo_pay")}</p>
        <div className="ok-cta">
          <Link href="/" className="btn btn-dark">{t("home")}</Link>
          <Link href="/akaun" className="btn btn-line">{t("see_account")}</Link>
        </div>
      </div>
    </div>
  );
}
