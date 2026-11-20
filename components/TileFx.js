"use client";
import { useEffect, useRef } from "react";

// Pointer-reactive bento tile surface:
//  - the tile's gradient background drifts slowly toward the cursor (gentle parallax)
//  - a large, faint palette glow trails the pointer while hovering
//  - the content drifts the opposite way (depth); the tile itself never moves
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
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      tpx = e.clientX - r.left;
      tpy = e.clientY - r.top;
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
      </div>
      <div className="tile-spot pointer-events-none absolute inset-0" aria-hidden />
      {/* Content drifts gently against the background for a layered, depth-y feel. */}
      <div className="tile-content relative h-full">{children}</div>
    </div>
  );
}
