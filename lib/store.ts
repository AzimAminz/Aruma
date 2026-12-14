"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PRODUCTS, priceOf } from "./data";

export type Line = { slug: string; ml: number; qty: number };

export const FREE_SHIP = 150;
export const SAMPLES = ["Coco Mademoiselle", "J'adore", "Light Blue", "Acqua di Giò", "Le Male", "Terre d'Hermès", "Black Opium", "Paradoxe"];
export const VOUCHERS: Record<string, number> = { WANGI10: 10, ARUMA15: 15 };

type State = {
  lines: Line[];
  wish: string[];
  recent: string[];
  samples: string[];
  gift: boolean;
  voucher: string | null;
  cartOpen: boolean;
  searchOpen: boolean;
  pulse: number; // bumps when something is added, header badge listens
  add: (slug: string, ml: number, qty?: number) => void;
  setQty: (slug: string, ml: number, qty: number) => void;
  remove: (slug: string, ml: number) => void;
  clear: () => void;
  toggleWish: (slug: string) => void;
  seen: (slug: string) => void;
  toggleSample: (name: string) => void;
  setGift: (v: boolean) => void;
  setVoucher: (v: string | null) => void;
  openCart: (v: boolean) => void;
  openSearch: (v: boolean) => void;
};

export const useShop = create<State>()(
  persist(
    (set, get) => ({
      lines: [], wish: [], recent: [], samples: [], gift: false, voucher: null,
      cartOpen: false, searchOpen: false, pulse: 0,
      add: (slug, ml, qty = 1) => {
        const lines = [...get().lines];
        const l = lines.find((x) => x.slug === slug && x.ml === ml);
        if (l) l.qty = Math.min(9, l.qty + qty); else lines.unshift({ slug, ml, qty });
        set({ lines, pulse: get().pulse + 1 });
      },
      setQty: (slug, ml, qty) => set({ lines: get().lines.map((l) => (l.slug === slug && l.ml === ml ? { ...l, qty: Math.max(1, Math.min(9, qty)) } : l)) }),
      remove: (slug, ml) => set({ lines: get().lines.filter((l) => !(l.slug === slug && l.ml === ml)) }),
      clear: () => set({ lines: [], samples: [], gift: false, voucher: null }),
      toggleWish: (slug) => { const w = get().wish; set({ wish: w.includes(slug) ? w.filter((x) => x !== slug) : [slug, ...w] }); },
      seen: (slug) => set({ recent: [slug, ...get().recent.filter((x) => x !== slug)].slice(0, 8) }),
      toggleSample: (name) => {
        const s = get().samples;
        if (s.includes(name)) set({ samples: s.filter((x) => x !== name) });
        else if (s.length < 3) set({ samples: [...s, name] });
      },
      setGift: (gift) => set({ gift }),
      setVoucher: (voucher) => set({ voucher }),
      openCart: (cartOpen) => set({ cartOpen, searchOpen: false }),
      openSearch: (searchOpen) => set({ searchOpen, cartOpen: false }),
    }),
    { name: "aruma-shop", partialize: (s) => ({ lines: s.lines, wish: s.wish, recent: s.recent, samples: s.samples, gift: s.gift, voucher: s.voucher }) }
  )
);

export function totals(lines: Line[], gift: boolean, voucher: string | null, express = false) {
  let sub = 0, count = 0;
  const items = lines.map((l) => {
    const p = PRODUCTS.find((x) => x.slug === l.slug)!;
    const size = p.sizes.find((s) => s.ml === l.ml) ?? p.sizes[0];
    const unit = priceOf(size, p);
    sub += unit * l.qty; count += l.qty;
    return { ...l, p, size, unit };
  });
  const off = voucher && VOUCHERS[voucher] ? Math.round(sub * VOUCHERS[voucher]) / 100 : 0;
  const ship = sub === 0 ? 0 : (sub - off >= FREE_SHIP ? 0 : 8) + (express ? 15 : 0);
  const wrap = gift && sub > 0 ? 5 : 0;
  return { items, sub, off, ship, wrap, total: Math.round((sub - off + ship + wrap) * 100) / 100, count };
}
