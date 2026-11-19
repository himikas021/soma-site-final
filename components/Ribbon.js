"use client";
import { useEffect, useRef } from "react";

// Palette stops across the ribbon (outer edge -> inner edge)
const STOPS = [
  [0.0, [64, 127, 235]], // #407FEB blue
  [0.28, [103, 193, 227]], // #67C1E3 sky
  [0.52, [98, 201, 200]], // #62C9C8 teal
  [0.78, [251, 255, 140]], // #FBFF8C yellow
  [1.0, [245, 251, 252]], // #F5FBFC mist
];

function colorAt(k) {
  for (let i = 0; i < STOPS.length - 1; i++) {
    const [a, ca] = STOPS[i];
    const [b, cb] = STOPS[i + 1];
    if (k <= b) {
      const t = (k - a) / (b - a);
      return ca.map((v, j) => v + (cb[j] - v) * t);
    }
  }
  return STOPS[STOPS.length - 1][1];
}

export default function Ribbon() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const STRANDS = 320;
    let raf;
    let W = 0;
    let H = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (time) => {
      const t = time / 1000;
      ctx.clearRect(0, 0, W, H);
      const narrow = W < 768;
      for (let s = 0; s < STRANDS; s++) {
        const k = s / (STRANDS - 1);
        // gentle travelling wave so the ribbon "breathes" and flows
        const w1 = Math.sin(t * 0.55 + k * 3.2) * 38;
        const w2 = Math.cos(t * 0.4 + k * 2.4) * 46;
        const w3 = Math.sin(t * 0.3 + k * 1.7) * 22;

        const sx = W * ((narrow ? 0.25 : 0.4) + 0.52 * k) + w3;
        const sy = -20;
        const ex = W + 20;
        const ey = H * (1.08 - 0.78 * k) + w3;
        const c1x = sx + W * 0.1 + w1;
        const c1y = H * (0.42 - 0.12 * k) + w2 * 0.6;
        const c2x = W * (0.72 + 0.18 * k) + w2;
        const c2y = ey - H * (0.12 + 0.1 * k) + w1;

        const [r, g, b] = colorAt(k);
        const shimmer = 1 + Math.sin(k * 520 + t * 1.5) * 0.035; // silky streaks
        ctx.strokeStyle = `rgba(${Math.min(255, r * shimmer)},${Math.min(255, g * shimmer)},${Math.min(255, b * shimmer)},0.55)`;
        ctx.lineWidth = (W / STRANDS) * 2.2 + 1;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.bezierCurveTo(c1x, c1y, c2x, c2y, ex, ey);
        ctx.stroke();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
