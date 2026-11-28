"use client";
import { useEffect, useRef } from "react";

// Interactive dot grid for the 「評価されない、急かされない時間」 tile (replaces the CSS dot pattern).
//  - Ambient: the whole grid drifts in a circle (~4x the old CSS speed).
//  - Hover: the drift eases down to a near-stop ("unhurried"), and dots near the cursor drift
//    gently away from it, swell and warm to teal. Each dot is a damped spring, so they settle back.
//  - Click: a soft ripple rolls out from the pointer through the grid.
// Pointer events are read from the enclosing .tile-fx, so the canvas itself never blocks content.
// Static (no animation) for prefers-reduced-motion; paused while offscreen.
const SPACING = 14;
const BASE_R = 1.15;
const DRIFT_PERIOD = 7000; // ms per circle at full speed (faster than the other tiles, so the dots read as moving)
const DRIFT_RADIUS = 14; // px
const HOVER_SPEED = 0.18; // drift speed while hovering, as a fraction of normal
const INFLUENCE = 120; // px radius of the cursor's effect
const PUSH = 16; // max px a dot is pushed away from the cursor

export default function DotField({ className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.closest(".tile-fx") || canvas?.parentElement;
    if (!canvas || !host) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0, h = 0, dpr = 1;
    let cols = 0, rows = 0, n = 0;
    let bx, by, ox, oy, vx, vy, glow, fade; // per-dot state
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      // One extra ring of dots beyond the edges so the drift never reveals an empty border.
      cols = Math.ceil(w / SPACING) + 3;
      rows = Math.ceil(h / SPACING) + 3;
      n = cols * rows;
      bx = new Float32Array(n); by = new Float32Array(n);
      ox = new Float32Array(n); oy = new Float32Array(n);
      vx = new Float32Array(n); vy = new Float32Array(n);
      glow = new Float32Array(n); fade = new Float32Array(n);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const k = j * cols + i;
        bx[k] = (i - 1) * SPACING;
        by[k] = (j - 1) * SPACING;
        // Same soft ellipse as the old CSS mask (centre 50% 60%, solid to 30%, gone by 70%).
        const ex = (bx[k] - w * 0.5) / (w * 0.5);
        const ey = (by[k] - h * 0.6) / (h * 0.6);
        const d = Math.sqrt(ex * ex + ey * ey) / Math.SQRT2;
        fade[k] = Math.max(0, Math.min(1, (0.7 - d) / 0.4));
      }
      draw(); // repaint immediately so a resize never shows a blank frame
    };

    // Pointer state (eased), ripple list, drift phase.
    let px = -9999, py = -9999, hover = 0, hoverT = 0;
    let speed = 1, speedT = 1, phase = 0;
    const ripples = [];

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - r.top;
      kick();
    };
    const onEnter = (e) => { onMove(e); hoverT = 1; speedT = HOVER_SPEED; kick(); };
    const onLeave = () => { hoverT = 0; speedT = 1; kick(); };
    const onDown = (e) => {
      const r = canvas.getBoundingClientRect();
      ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: 0 });
      kick();
    };

    function draw() {
      if (!n) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const dx = Math.cos(phase) * DRIFT_RADIUS, dy = Math.sin(phase) * DRIFT_RADIUS;
      for (let k = 0; k < n; k++) {
        if (fade[k] <= 0.01 && glow[k] <= 0.01) continue;
        const x = bx[k] + dx + ox[k], y = by[k] + dy + oy[k];
        const g = glow[k];
        const a = Math.min(1, fade[k] * 0.38 + g * 0.6);
        // Blue (#407FEB) at rest, warming to teal (#1ECDCA) under the cursor.
        const cr = Math.round(64 + (30 - 64) * g);
        const cg = Math.round(127 + (205 - 127) * g);
        const cb = Math.round(235 + (202 - 235) * g);
        ctx.fillStyle = `rgba(${cr},${cg},${cb},${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, BASE_R + g * 1.7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    let raf = 0, last = 0, visible = true;
    const tick = (now) => {
      const dt = last ? Math.min(now - last, 64) : 16.7;
      last = now;
      const f = dt / 16.7;
      // Slow, calm easing for hover in/out and the drift slowdown (~2.5% per frame).
      const ease = 1 - Math.pow(1 - 0.025, f);
      hover += (hoverT - hover) * (1 - Math.pow(1 - 0.06, f));
      speed += (speedT - speed) * ease;
      phase += (dt / DRIFT_PERIOD) * Math.PI * 2 * speed;

      const dx = Math.cos(phase) * DRIFT_RADIUS, dy = Math.sin(phase) * DRIFT_RADIUS;
      for (const rp of ripples) rp.t += dt;
      while (ripples.length && ripples[0].t > 2600) ripples.shift();

      const stiff = 0.012 * f, damp = Math.pow(0.86, f);
      for (let k = 0; k < n; k++) {
        const x = bx[k] + dx, y = by[k] + dy;
        let fx = 0, fy = 0, g = 0;
        if (hover > 0.001) {
          const ddx = x - px, ddy = y - py;
          const d = Math.sqrt(ddx * ddx + ddy * ddy);
          if (d < INFLUENCE) {
            const t = 1 - d / INFLUENCE;
            const s = t * t * (3 - 2 * t) * hover; // smoothstep falloff
            const inv = d > 0.001 ? 1 / d : 0;
            // Target offset: pushed outward; the spring pulls toward it.
            fx += ddx * inv * PUSH * s;
            fy += ddy * inv * PUSH * s;
            g = s;
          }
        }
        for (const rp of ripples) {
          const ddx = x - rp.x, ddy = y - rp.y;
          const d = Math.sqrt(ddx * ddx + ddy * ddy);
          const front = rp.t * 0.22; // px per ms
          const band = d - front;
          if (band > -40 && band < 40) {
            const life = 1 - rp.t / 2600;
            const s = Math.cos((band / 40) * Math.PI * 0.5) * life;
            const inv = d > 0.001 ? 1 / d : 0;
            fx += ddx * inv * 9 * s;
            fy += ddy * inv * 9 * s;
            g = Math.max(g, s * 0.8);
          }
        }
        vx[k] = (vx[k] + (fx - ox[k]) * stiff) * damp;
        vy[k] = (vy[k] + (fy - oy[k]) * stiff) * damp;
        ox[k] += vx[k] * f;
        oy[k] += vy[k] * f;
        glow[k] += (g - glow[k]) * (1 - Math.pow(1 - 0.08, f));
      }
      draw();
      // Keep running while visible: the ambient drift never stops, it only slows.
      raf = visible ? requestAnimationFrame(tick) : 0;
      if (!raf) last = 0;
    };
    const kick = () => { if (!raf && visible && !reduce) raf = requestAnimationFrame(tick); };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    if (reduce) return () => ro.disconnect();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) kick();
    });
    io.observe(canvas);

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine) {
      host.addEventListener("pointerenter", onEnter);
      host.addEventListener("pointermove", onMove);
      host.addEventListener("pointerleave", onLeave);
    }
    host.addEventListener("pointerdown", onDown);
    kick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
