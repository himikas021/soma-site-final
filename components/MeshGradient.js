"use client";
import { useEffect, useRef } from "react";

// Stripe-style flowing gradient (MiniGL-like) as a single full-canvas fragment shader:
// simplex-noise domain warping mixes the palette, and a soft diagonal wave clips it so the
// left / lower-left stays pure white. Output is premultiplied alpha, transparent outside the wave.

const PALETTE = {
  c1: "#FAFF77", // yellow
  c2: "#1ECDCA", // teal
  c3: "#FFFFFF", // white
  c4: "#3DC5E6", // sky
};

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uShape; // 0 = home hero diagonal wave; 1 = top band with a soft wavy bottom edge;
                      // 2 = あなたへ hero: full-bleed vortex swirl, white only in the corners
uniform vec3 c1, c2, c3, c4;

// --- 3D simplex noise (Ashima Arts / Stefan Gustavson, MIT) ---
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = vec2(uv.x, 1.0 - uv.y);          // top-left origin, y down
  float aspect = uRes.x / uRes.y;
  float t = uTime;

  // Diagonal wave: starts ~28% across at the top, curves out to ~88% at the bottom,
  // passing behind the tail of the headline (like Stripe's hero).
  float edge = 0.28 + 0.60 * pow(p.y, 1.3)
             + 0.035 * sin(p.y * 3.4 + t * 0.55)
             + 0.025 * sin(p.y * 5.1 - t * 0.23 + 1.7) * cos(t * 0.11) // mirrored in edgeX() (JS)
             // Finish the ribbon inside the hero: below the headline the edge sweeps out to the right,
             // so the band tapers off through the right side (~80% down) instead of being cut by the
             // hero's bottom edge; the bottom stays white and joins the next section cleanly.
             + 0.55 * smoothstep(0.62, 1.0, p.y);
  // Portrait / phone screens (Stripe's mobile hero): the ribbon only fills the top-right corner.
  // It starts ~24% across at the top (behind the logo pill) and curves out to leave the right edge ~62% down, so the
  // headline sits mostly on white with just its tail running into the colour. Blends in as the
  // screen turns portrait (aspect 1.0 -> 0.6). Mirrored in edgeX() (JS).
  float pf = smoothstep(1.0, 0.6, aspect);
  float edgeP = 0.24 + 0.76 * pow(p.y / 0.62, 1.5)
              + 0.03 * sin(p.y * 4.0 + t * 0.55)
              + 0.02 * sin(p.y * 6.3 - t * 0.23 + 1.7) * cos(t * 0.11);
  edge = mix(edge, edgeP, pf);
  float d = (p.x - edge) * aspect;          // distance from the wave, in hero-height units
  vec2 flow = vec2(d, p.y);
  if (uShape > 0.5) {
    // Band shape: colour fills from the top down to a slow, rolling wavy edge (~70% of the height),
    // deepest colour at the top. Flow runs horizontally along the band.
    float yEdge = 0.70 + 0.07 * sin(p.x * aspect * 1.6 + t * 0.45)
                + 0.04 * sin(p.x * aspect * 3.1 - t * 0.27 + 1.3);
    d = (yEdge - p.y) * 1.6;
    flow = vec2(d, p.x * aspect * 0.55);
  }
  // Misty, diffused boundary (~30px each side of the wave). Only the diagonal is feathered:
  // nothing fades toward the top/right/bottom, so colour runs cleanly to every outer edge.
  // Portrait: d is compressed by the narrow aspect, so tighten the feather to keep a crisp,
  // Stripe-like ribbon edge (~12px) instead of a wide haze.
  float fe = 0.035 * mix(1.0, 0.35, pf);
  float mask = smoothstep(-fe, fe, d);

  // Domain-warped noise flowing along the ribbon.
  vec2 q = flow;
  float n1 = snoise(vec3(q * vec2(1.2, 1.6), t * 0.07));
  float n2 = snoise(vec3(q * 2.4 + n1 * 0.7, t * 0.11 + 10.0));
  // On portrait the band is narrow in hero-height units, so stretch the colour ramp to still run
  // the full yellow -> teal -> sky range across it (like Stripe's purple -> pink -> orange).
  float k = clamp(d * mix(1.25, 3.2, pf) + n1 * 0.2 + n2 * 0.09, 0.0, 1.0);

  // Palette ramp from the wave edge outward: white -> yellow -> teal -> sky.
  // Starts already tinted so the wave has a clean, visible edge against the white page.
  vec3 col = mix(mix(c3, c1, 0.45), c1, smoothstep(0.0, 0.16, k));
  col = mix(col, c2, smoothstep(0.16, 0.48, k));
  col = mix(col, c4, smoothstep(0.42, 0.85, k));
  // Soft white light streaks drifting through.
  col = mix(col, c3, smoothstep(0.45, 0.95, n2) * 0.45);
  // Richer grade: push saturation ~25% past the palette, with only a light ~4% lift toward white.
  col = mix(vec3(dot(col, vec3(0.299, 0.587, 0.114))), col, 1.25);
  col = mix(col, vec3(1.0), 0.04);
  // Fine flow lines, like Stripe's ribbon texture.
  col += 0.025 * sin((d + n1 * 0.04) * uRes.y * 0.9);
  // Film grain (~5%), zero-mean so it adds texture without lifting or washing out the colours.
  col += (hash(gl_FragCoord.xy + fract(t * 13.0) * 97.0) - 0.5) * 0.05;

  if (uShape > 1.5) {
    // Vortex swirl (あなたへ hero). Colour fills the whole hero and curls around the centre, where
    // the headline sits; white comes in only toward the corners. Different flow from shapes 0/1:
    // instead of drifting along a ribbon, the field rotates like a slow whirlpool (inner turns
    // faster than outer), and the amount of twist slowly tightens and relaxes.
    // Horizontal scale capped so on a wide, short banner (1440x420) the core stretches across
    // the headline instead of shrinking to a small circle.
    vec2 c = (p - vec2(0.5, 0.52)) * vec2(min(aspect, 1.6), 1.0);
    float r = length(c);
    float twist = 1.6 + 0.6 * sin(t * 0.13);
    float ang = atan(c.y, c.x) + twist / (r + 0.35) - t * 0.12;
    vec2 sw = vec2(cos(ang), sin(ang)) * r;
    float m1 = snoise(vec3(sw * 1.3, t * 0.06));
    float m2 = snoise(vec3(sw * 2.6 + m1 * 0.8, t * 0.09 + 4.0));
    // Deeper teal toward the centre (behind the white text), lighter/yellower outward.
    float kk = clamp(1.1 - r * 0.8 + m1 * 0.22 + m2 * 0.1, 0.0, 1.0);
    vec3 sc = mix(mix(c1, c3, 0.45), c2, smoothstep(0.1, 0.55, kk)); // soft pale yellow -> teal
    sc = mix(sc, c4, smoothstep(0.55, 0.95, kk) * 0.55);       // a little sky in the deepest swirls
    sc = mix(sc, c2 * 0.86, smoothstep(0.7, 1.0, kk) * 0.5);   // saturated deep teal core (clean, not grey)
    // Soft white light curling through the swirl.
    sc = mix(sc, c3, smoothstep(0.55, 1.0, m2) * 0.3 * (1.0 - smoothstep(0.0, 0.5, kk - 0.3)));
    // White only in the corners (elliptical distance from the centre).
    float cr = length((p - 0.5) * 2.0);
    sc = mix(sc, c3, smoothstep(0.85, 1.32, cr + m1 * 0.08));
    sc = mix(vec3(dot(sc, vec3(0.299, 0.587, 0.114))), sc, 1.15);  // gentle saturation lift, no grain
    gl_FragColor = vec4(clamp(sc, 0.0, 1.0), 1.0);
    return;
  }
  gl_FragColor = vec4(clamp(col, 0.0, 1.0) * mask, mask);
}
`;

const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader compile failed (context lost?)");
  return s;
}

// JS twin of the shader's wave edge: x (0..1 of width) of the boundary at height y (0..1).
// HeroFx uses it to clip the overlay text layers to exactly the area the ribbon covers.
const smoothstep = (e0, e1, x) => {
  const k = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return k * k * (3 - 2 * k);
};
export function edgeX(y, t, aspect) {
  const land =
    0.28 + 0.6 * Math.pow(y, 1.3) +
    0.035 * Math.sin(y * 3.4 + t * 0.55) +
    0.025 * Math.sin(y * 5.1 - t * 0.23 + 1.7) * Math.cos(t * 0.11) +
    0.55 * smoothstep(0.62, 1.0, y);
  const port =
    0.24 + 0.76 * Math.pow(y / 0.62, 1.5) +
    0.03 * Math.sin(y * 4.0 + t * 0.55) +
    0.02 * Math.sin(y * 6.3 - t * 0.23 + 1.7) * Math.cos(t * 0.11);
  const pf = smoothstep(1.0, 0.6, aspect);
  return land + (port - land) * pf;
}

export default function MeshGradient({ className = "", onFrame, shape = 0 }) {
  const ref = useRef(null);
  const onFrameRef = useRef(onFrame);
  onFrameRef.current = onFrame;

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: true, alpha: true });
    if (!gl || gl.isContextLost()) {
      canvas.dataset.fallback = "true"; // CSS fallback in globals.css
      return;
    }

    let prog;
    try {
      prog = gl.createProgram();
      gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    } catch (e) {
      console.error("MeshGradient:", e);
      canvas.dataset.fallback = "true";
      return;
    }
    delete canvas.dataset.fallback;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, "uRes");
    const uTime = gl.getUniformLocation(prog, "uTime");
    gl.uniform1f(gl.getUniformLocation(prog, "uShape"), shape);
    Object.entries(PALETTE).forEach(([k, hex]) => gl.uniform3fv(gl.getUniformLocation(prog, k), hexToRgb(hex)));

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now() - 12000; // start mid-flow, not at t=0
    let raf = 0;
    let visible = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uRes, w, h);
    };

    const draw = (now) => {
      const t = (now - start) / 1000;
      gl.uniform1f(uTime, t);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      onFrameRef.current?.(t, canvas.clientWidth, canvas.clientHeight);
    };

    const loop = (now) => {
      draw(now);
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const play = () => {
      if (!reduce && !raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    resize();
    draw(performance.now()); // paint immediately; don't wait for the first frame

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(canvas);

    // Pause when scrolled out of view or the tab is hidden.
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      play();
    });
    io.observe(canvas);
    const onVis = () => play();
    document.addEventListener("visibilitychange", onVis);
    play();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      // Free GL objects but keep the context: React dev mode re-runs this effect on the same canvas.
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={`mesh-gradient ${className}`} />;
}
