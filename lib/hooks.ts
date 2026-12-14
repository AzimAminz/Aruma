"use client";
import { useEffect, useState } from "react";

// Store values that come from localStorage only render after mount, so server HTML matches.
export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

export const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
