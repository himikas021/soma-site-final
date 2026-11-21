"use client";
import { useEffect, useRef } from "react";

// Pointer-reactive bento tile surface:
//  - the tile's gradient background drifts slowly toward the cursor (gentle parallax)
//  - a large, faint palette glow trails the pointer while hovering
//  - the tile and its content never move; only the background layers react
// Everything is heavily eased so it feels calm rather than responsive-twitchy.
// Writes CSS variables on the tile (no React re-renders). Skipped on touch-only devices and
// for prefers-reduced-motion, where the tile stays static.
export default function TileFx({ className = "", bg, soft = false, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!el || !fine || reduce) return;
    el.dataset.live = ""; // enables the pointer-local colour flip in CSS

    let raf = 0;
    let last = 0;
    // Targets and eased values: parallax in -1..1, spotlight position in px.
    let tx = 0, ty = 0, cx = 0, cy = 0;
    let tpx = 0, tpy = 0, cpx = 0, cpy = 0;

    const tick = (now) => {
      // Slow, frame-rate-independent easing (~4% of the remaining distance per 60fps frame).
      const dt = last ? Math.min(now - last, 64) : 16.7;
      last = now;
      const k = 1 - Math.pow(1 - 0.04, dt / 16.7);
      cx += (tx - cx) * k;
      cy += (ty - cy) * k;
      cpx += (tpx - cpx) * k;
      cpy += (tpy - cpy) * k;
      el.style.setProperty("--mx", cx.toFixed(4));
      el.style.setProperty("--my", cy.toFixed(4));
      el.style.setProperty("--px", `${cpx.toFixed(1)}px`);
      el.style.setProperty("--py", `${cpy.toFixed(1)}px`);
      const moving = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.0005 || Math.abs(tpx - cpx) + Math.abs(tpy - cpy) > 0.3;
      raf = moving ? requestAnimationFrame(tick) : 0;
      if (!raf) last = 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };

    const onEnter = (e) => {
      // Start the spotlight where the pointer enters, so it doesn't glide in from a corner.
      const r = el.getBoundingClientRect();
      cpx = tpx = e.clientX - r.left;
      cpy = tpy = e.clientY - r.top;
      el.style.setProperty("--rx", `${tpx}px`);
      el.style.setProperty("--ry", `${tpy}px`);
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      tpx = e.clientX - r.left;
      tpy = e.clientY - r.top;
      // Raw (un-eased) pointer position: the colour flip sits exactly under the cursor.
      el.style.setProperty("--rx", `${tpx.toFixed(1)}px`);
      el.style.setProperty("--ry", `${tpy.toFixed(1)}px`);
      tx = (tpx / r.width) * 2 - 1;
      ty = (tpy / r.height) * 2 - 1;
      kick();
    };
    const onLeave = () => { tx = 0; ty = 0; kick(); };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className={`tile-fx group relative overflow-hidden rounded-[24px] bg-white shadow-soft ring-1 ring-slate-900/[0.05] ${className}`}>
      {/* The blur sits on a wrapper: CSS applies filter before clip-path, so blurring the clipped
          layer itself would be re-cut to a hard edge. Wrapper overhangs the tile so the blur
          never pulls white in from the tile's own borders. */}
      <div className={`tile-parallax absolute -inset-6 ${soft ? "tile-soft" : ""}`} aria-hidden>
        <div className={`tile-bg absolute inset-0 ${bg}`} />
        {/* Same gradient, colour-dodged onto the tile in a circle under the pointer. */}
        <div className="tile-flip absolute inset-0">
          <div className={`tile-bg tile-bg-flip absolute inset-0 ${bg}`} />
        </div>
      </div>
      <div className="tile-spot pointer-events-none absolute inset-0" aria-hidden />
      {/* Content stays put; only the background layers above react to the pointer. */}
      <div className="tile-content relative h-full">{children}</div>
    </div>
  );
}
