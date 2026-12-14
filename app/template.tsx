"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Runs on every navigation: a cream curtain lifts off the new page, then
// anything marked data-rv rises in as it scrolls into view.
export default function Template({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const curtain = root.current!.querySelector(".curtain");
    if (reduce) { gsap.set(curtain, { display: "none" }); return; }
    gsap.timeline()
      .set(curtain, { yPercent: 0 })
      .to(curtain, { yPercent: -100, duration: 0.8, ease: "power4.inOut", delay: 0.05 })
      .set(curtain, { display: "none" });

    const items = gsap.utils.toArray<HTMLElement>("[data-rv]", root.current);
    if (!items.length) return;
    gsap.set(items, { opacity: 0, y: 28 });
    ScrollTrigger.batch(items, {
      start: "top 92%",
      once: true,
      onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.9, stagger: 0.07, ease: "power3.out", overwrite: true }),
    });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, { scope: root });

  return (
    <div ref={root} className="page">
      <div className="curtain" aria-hidden="true"><span>Aruma</span></div>
      {children}
    </div>
  );
}
