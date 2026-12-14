"use client";
import gsap from "gsap";
import { reduced } from "./hooks";

// Clone the product photo and arc it into the bag icon in the header.
export function flyToBag(from: HTMLElement | null) {
  const to = document.querySelector<HTMLElement>("[data-bag]");
  if (!from || !to || reduced()) return Promise.resolve();
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  const ghost = from.cloneNode(true) as HTMLElement;
  Object.assign(ghost.style, {
    position: "fixed", left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px",
    margin: "0", zIndex: "300", pointerEvents: "none", borderRadius: "12px", overflow: "hidden", objectFit: "cover",
  });
  document.body.appendChild(ghost);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  return new Promise<void>((done) => {
    gsap.timeline({ onComplete: () => { ghost.remove(); done(); } })
      .to(ghost, { x: dx, duration: 0.75, ease: "power2.in" }, 0)
      .to(ghost, { y: dy, duration: 0.75, ease: "back.in(1.4)" }, 0)
      .to(ghost, { scale: 0.08, opacity: 0.6, borderRadius: "50%", duration: 0.75, ease: "power2.in" }, 0)
      .fromTo(to, { scale: 1 }, { scale: 1.25, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" }, 0.7);
  });
}
