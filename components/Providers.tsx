"use client";
import { ReactLenis, useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useShop } from "@/lib/store";
import { useLang } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

// Lenis drives the scroll; GSAP's ticker drives Lenis so ScrollTrigger stays in sync.
function Sync() {
  const lenis = useLenis(ScrollTrigger.update);
  useEffect(() => {
    if (!lenis) return;
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(tick);
  }, [lenis]);

  // stop page scroll while a drawer or overlay is open
  const locked = useShop((s) => s.cartOpen || s.searchOpen);
  useEffect(() => {
    if (!lenis) return;
    if (locked) lenis.stop(); else lenis.start();
  }, [locked, lenis]);

  // apply the saved language after mount (server always renders English)
  useEffect(() => {
    try { const l = localStorage.getItem("aruma-lang"); if (l === "ms" || l === "en") useLang.getState().setLang(l); } catch {}
  }, []);

  const path = usePathname();
  useEffect(() => { lenis?.scrollTo(0, { immediate: true }); }, [path, lenis]);
  return null;
}

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: false,
        duration: 1.1,
        prevent: (n: HTMLElement) => !!n.closest?.("[data-lenis-prevent], .drawer, .search, dialog, .lb"),
      }}
    >
      <Sync />
      {children}
    </ReactLenis>
  );
}
