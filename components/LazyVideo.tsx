"use client";
import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

// Looping background film that costs nothing until it's needed:
// - the file only downloads once the video comes near the screen (or straight away with `eager`)
// - it pauses whenever it scrolls out of view, so phones don't decode video nobody sees
// - with Data Saver on or a 2G connection it stays on the poster image
type Props = { src: string; poster: string; eager?: boolean; className?: string };

function lowData() {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return !!c && (c.saveData || /2g/.test(c.effectiveType ?? ""));
}

const LazyVideo = forwardRef<HTMLVideoElement, Props>(function LazyVideo({ src, poster, eager, className }, ref) {
  const v = useRef<HTMLVideoElement>(null);
  useImperativeHandle(ref, () => v.current!);

  useEffect(() => {
    const el = v.current!;
    if (lowData()) return;
    const load = () => { if (!el.src) { el.src = src; el.load(); } };
    if (eager) load();
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { load(); el.play().catch(() => {}); }
      else el.pause();
    }, { rootMargin: "300px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [src, eager]);

  return <video ref={v} className={className} poster={poster} muted loop playsInline preload="none" aria-hidden />;
});

export default LazyVideo;
