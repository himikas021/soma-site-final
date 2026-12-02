"use client";
import { useEffect, useRef } from "react";

// Image-to-particle canvas: the blob artwork becomes a fine, film-grain field of tiny dots that
// scatter away from the cursor, change colour inside the cursor radius, and spring back.
//
// Source: public/img/blobbport.png, a transparent render of Desktop/SVG/blobbport.svg with its two
// grain-texture masks switched off, so the body and both leaves are complete (the SVG's masks and
// blend modes don't draw reliably onto a canvas, and its artboard cut the blob off).
//
// Clean grain look:
//  - dots are ~1 CSS px and densely packed, jittered off the grid (no visible rows)
//  - the artwork's transparency is dithered: where it's 30% opaque, ~30% of dots exist, so edges
//    and pale areas dissolve into speckle instead of fading flat
//  - each dot's colour is randomly lifted toward white (and a few slightly darkened) = fine noise
// Rendering writes dots straight into a pixel buffer (fast enough for ~100k+ dots), and the loop
// skips work entirely while every dot is at rest and the cursor is away.
//
// The canvas fills its parent, so give the parent a size (e.g. h-[600px] or h-screen).

const DEFAULTS = {
  src: "/img/blobbport.webp", // lossless WebP of blobbport.png (identical visible pixels)
  step: 0.95, // sampling spacing in CSS px (smaller = denser)
  dot: 1, // dot size in CSS px
  grain: 0.32, // max random lift toward white per dot (0 = no colour noise)
  radius: 60, // interaction radius in CSS px
  push: 6, // repel strength
  ease: 0.1, // spring pull back to origin
  friction: 0.85, // velocity damping
  fit: 0.8, // image takes up to 80% of the canvas (contain)
  fitWidth: undefined, // optional separate width limit (defaults to fit); keeps the blob inside narrow screens
  anchor: "center", // "center" | "bottom" (sits on the bottom edge, centred horizontally)
  hoverColor: "#FFFFFF", // dot colour inside the cursor radius
};

// Little-endian RGBA packed into one Uint32 for the pixel buffer.
const pack = (r, g, b) => ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
const hex = (h) => pack(parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16));

export default function BlobParticles({ className = "", ...opts }) {
  const canvasRef = useRef(null);
  const mouse = useRef({ x: -9999, y: -9999, moved: false });
  const o = { ...DEFAULTS, ...opts };
  const optsRef = useRef(o);
  optsRef.current = o;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const { src } = optsRef.current;
    let raf = 0;
    let loaded = false;
    let dpr = 1;
    let W = 0; // device-pixel size
    let H = 0;
    let image = null;
    let buf = null;
    // Particles as parallel typed arrays (much faster than objects at this count).
    let n = 0, ox, oy, px, py, vx, vy, col, active;
    let dirty = true;

    const img = new Image();

    const setup = () => {
      const { step, fit, fitWidth, anchor, grain } = optsRef.current;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      W = Math.max(1, Math.round(width * dpr));
      H = Math.max(1, Math.round(height * dpr));
      canvas.width = W;
      canvas.height = H;
      image = ctx.createImageData(W, H);
      buf = new Uint32Array(image.data.buffer);
      n = 0;
      dirty = true;
      if (!loaded || !width || !height) return;

      // Fit the image inside the canvas ("contain"), centred horizontally.
      const scale = Math.min((width * (fitWidth ?? fit)) / img.naturalWidth, (height * fit) / img.naturalHeight);
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      const offX = Math.round((width - w) / 2);
      const offY = anchor === "bottom" ? height - h : Math.round((height - h) / 2);

      // Hidden off-screen canvas at CSS-pixel size, read once with getImageData.
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d", { willReadFrequently: true });
      octx.drawImage(img, 0, 0, w, h);
      const { data } = octx.getImageData(0, 0, w, h);

      // Bottom-anchored: drop the artwork's transparent padding so the blob sits on the edge.
      let shiftY = 0;
      if (anchor === "bottom") {
        let lastRow = h - 1;
        outer: for (; lastRow > 0; lastRow--) {
          for (let x = 0; x < w; x++) if (data[(lastRow * w + x) * 4 + 3] > 24) break outer;
        }
        shiftY = h - 1 - lastRow;
      }

      const max = Math.ceil(w / step) * Math.ceil(h / step);
      ox = new Float32Array(max); oy = new Float32Array(max);
      px = new Float32Array(max); py = new Float32Array(max);
      vx = new Float32Array(max); vy = new Float32Array(max);
      col = new Uint32Array(max); active = new Uint8Array(max);

      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const fx = x + Math.random() * step; // jitter inside the cell
          const fy = y + Math.random() * step;
          const sx = Math.min(w - 1, fx | 0);
          const sy = Math.min(h - 1, fy | 0);
          const i = (sy * w + sx) * 4;
          const a = data[i + 3];
          if (a < 8) continue; // transparent
          if (Math.random() > Math.pow(a / 255, 0.85)) continue; // dither the transparency
          let r = data[i], g = data[i + 1], b = data[i + 2];
          if (r + g + b < 30) continue; // black
          // Fine colour noise: lift most dots a little toward white, darken a few slightly.
          const l = Math.random() < 0.12 ? -Math.random() * 0.08 : Math.random() * grain;
          r = Math.max(0, Math.min(255, Math.round(r + (l > 0 ? (255 - r) * l : r * l))));
          g = Math.max(0, Math.min(255, Math.round(g + (l > 0 ? (255 - g) * l : g * l))));
          b = Math.max(0, Math.min(255, Math.round(b + (l > 0 ? (255 - b) * l : b * l))));
          ox[n] = px[n] = offX + fx;
          oy[n] = py[n] = offY + shiftY + fy;
          col[n] = pack(r, g, b);
          n++;
        }
      }
    };

    // The loop only runs while the canvas is on screen and the tab is visible (no idle wake-ups).
    let onScreen = true;
    const tick = () => {
      raf = onScreen && !document.hidden ? requestAnimationFrame(tick) : 0;
      const { radius, push, ease, friction, hoverColor, dot, onTouch } = optsRef.current;
      const mx = mouse.current.x;
      const my = mouse.current.y;
      if (!dirty && !mouse.current.moved) return; // everything at rest: nothing to do
      mouse.current.moved = false;
      dirty = false;

      const hover = hex(hoverColor);
      const d = Math.max(1, Math.round(dot * dpr));
      const r2 = radius * radius;
      buf.fill(0);
      let touching = false;

      for (let k = 0; k < n; k++) {
        let x = px[k], y = py[k];
        const dx = x - mx;
        const dy = y - my;
        const dist2 = dx * dx + dy * dy;
        const inside = dist2 < r2;

        if (inside) {
          // Repel: stronger the closer the dot is to the cursor.
          const distance = Math.sqrt(dist2) || 0.0001;
          const force = (radius - distance) / radius;
          vx[k] += (dx / distance) * force * push;
          vy[k] += (dy / distance) * force * push;
          active[k] = 1;
          touching = true;
        }

        if (active[k]) {
          // Spring back to the origin, damped so it settles instead of oscillating forever.
          vx[k] += (ox[k] - x) * ease;
          vy[k] += (oy[k] - y) * ease;
          vx[k] *= friction;
          vy[k] *= friction;
          x += vx[k];
          y += vy[k];
          if (!inside && Math.abs(vx[k]) + Math.abs(vy[k]) < 0.01 && Math.abs(ox[k] - x) + Math.abs(oy[k] - y) < 0.05) {
            x = ox[k]; y = oy[k]; vx[k] = vy[k] = 0; active[k] = 0; // settled
          } else {
            dirty = true;
          }
          px[k] = x; py[k] = y;
        }

        // Hover colour inside the radius; original (grained) colour as soon as it's outside.
        const c = inside ? hover : col[k];
        const bx = (x * dpr) | 0;
        const by = (y * dpr) | 0;
        for (let yy = 0; yy < d; yy++) {
          const row = by + yy;
          if (row < 0 || row >= H) continue;
          const base = row * W;
          for (let xx = 0; xx < d; xx++) {
            const colx = bx + xx;
            if (colx >= 0 && colx < W) buf[base + colx] = c;
          }
        }
      }
      ctx.putImageData(image, 0, 0);
      if (touching) onTouch?.(); // at most once per frame while the cursor is on the dots
    };

    img.onload = () => {
      loaded = true;
      setup();
    };
    img.src = src;

    const onResize = () => setup();
    setup();
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", onResize);

    const resume = () => {
      if (!raf && onScreen && !document.hidden) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      resume();
    });
    io.observe(canvas);
    document.addEventListener("visibilitychange", resume);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("resize", onResize);
      img.onload = null;
    };
  }, []);

  const onMouseMove = (e) => {
    const r = canvasRef.current.getBoundingClientRect();
    mouse.current.x = e.clientX - r.left;
    mouse.current.y = e.clientY - r.top;
    mouse.current.moved = true;
  };
  const onMouseLeave = () => {
    mouse.current.x = -9999;
    mouse.current.y = -9999;
    mouse.current.moved = true;
  };

  return (
    <canvas
      ref={canvasRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      aria-hidden
      className={`block h-full w-full ${className}`}
    />
  );
}
