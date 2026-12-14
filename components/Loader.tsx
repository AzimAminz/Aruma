"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

// First visit of the session: a perfume bottle fills up while the page loads.
// React owns this node, so we unmount it with state instead of el.remove()
// (removing it by hand breaks React's insertBefore on later renders).
export default function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let seen = false;
    try { seen = sessionStorage.getItem("aruma-seen") === "1"; } catch {}
    if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) { setDone(true); return; }

    document.documentElement.classList.add("loading");
    const pct = el.querySelector(".ld-pct")!, liquid = el.querySelector(".ld-liquid")!;
    const state = { v: 0 };
    let cancelled = false;
    const loaded = new Promise<void>((r) => (document.readyState === "complete" ? r() : addEventListener("load", () => r(), { once: true })));
    const fill = gsap.to(state, {
      v: 100, duration: 1.8, ease: "power2.inOut",
      onUpdate: () => { pct.textContent = Math.round(state.v) + "%"; gsap.set(liquid, { attr: { y: 60 - state.v * 0.46, height: state.v * 0.46 } }); },
    });
    let out: gsap.core.Timeline | undefined;
    Promise.all([loaded, fill.then()]).then(() => {
      if (cancelled) return;
      out = gsap.timeline({ onComplete: () => { try { sessionStorage.setItem("aruma-seen", "1"); } catch {} document.documentElement.classList.remove("loading"); setDone(true); } })
        .to(el.querySelectorAll(".ld-in > *"), { y: -20, opacity: 0, stagger: 0.05, duration: 0.4, ease: "power2.in" })
        .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.9, ease: "power4.inOut" }, "-=0.1");
    });
    return () => {
      cancelled = true;
      fill.kill(); out?.kill();
      document.documentElement.classList.remove("loading");
    };
  }, []);

  if (done) return null;
  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="ld-in">
        <svg viewBox="0 0 40 64" className="ld-bottle">
          <defs><clipPath id="ldc"><rect x="6" y="14" width="28" height="46" rx="5" /></clipPath></defs>
          <rect className="ld-liquid" x="6" y="60" width="28" height="0" clipPath="url(#ldc)" />
          <rect x="6" y="14" width="28" height="46" rx="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <rect x="15" y="6" width="10" height="8" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <rect x="13" y="2" width="14" height="4" rx="1" fill="currentColor" />
        </svg>
        <p className="ld-name">Aruma</p>
        <p className="ld-pct">0%</p>
      </div>
    </div>
  );
}
