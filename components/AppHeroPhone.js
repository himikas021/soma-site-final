"use client";
import { useEffect, useRef } from "react";
import LazyVideo from "./LazyVideo";
import PhoneFrame, { PHONE_BEZEL_COLOR, PHONE_EDGE_COLOR } from "./PhoneFrame";

// Bearable-style tilted phone. It rests at a 3D angle and leans toward the pointer (eased with rAF,
// pointer anywhere over the hero). Reduced motion: it stays at its resting angle.
// Sticker chips float around it (a gentle bob, CSS .app-bob in globals.css).
const REST = { x: 16, y: -26, z: 6 };
// Real depth: the body is a stack of 1px slices behind the front face (preserve-3d), so the charcoal
// side shows as the phone turns. No filter on the 3D parent (filters flatten 3D); the shadow is a
// separate blurred ellipse on the ground.
const DEPTH = 18;

export default function AppHeroPhone() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.transform = `rotateX(${REST.x - cy * 8}deg) rotateY(${REST.y + cx * 12}deg) rotateZ(${REST.z}deg)`;
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("pointermove", onMove); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div className="relative mx-auto flex h-[560px] w-full max-w-[460px] items-center justify-center [perspective:1400px] md:h-[640px]">
      {/* soft morphing blob behind the phone */}
      <div aria-hidden className="fy-blob absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle_at_35%_30%,#FCFFD0,#A8EAE5_55%,#C3E7F4)] opacity-90 md:h-[460px] md:w-[460px]" />

      <div aria-hidden className="absolute bottom-[9%] left-1/2 h-[40px] w-[230px] -translate-x-[40%] rounded-[50%] bg-[#164246]/25 blur-2xl" />
      <div
        ref={ref}
        className="relative will-change-transform [transform-style:preserve-3d]"
        style={{ transform: `rotateX(${REST.x}deg) rotateY(${REST.y}deg) rotateZ(${REST.z}deg)` }}
      >
        {/* Screen recording of the app (public/videos/soma-app-720.mp4: status/nav bars cropped off,
            denoised + upscaled from the 592px original). No bezel in the clip, so it simply fills the screen. */}
        {/* body slices: back plate darkest, sides charcoal */}
        {Array.from({ length: DEPTH }, (_, i) => (
          <div
            key={i}
            aria-hidden
            className="absolute inset-0 rounded-[40px]"
            style={{
              transform: `translateZ(${-(i + 1)}px)`,
              background: i === DEPTH - 1 ? "#1A1D1F" : i % 6 === 0 ? PHONE_BEZEL_COLOR : PHONE_EDGE_COLOR,
            }}
          />
        ))}
        {/* side buttons, sticking out of the left edge mid-depth */}
        <span aria-hidden className="absolute -left-[3px] top-[96px] h-[34px] w-[5px] rounded-l-full bg-[#3A3F43]" style={{ transform: `translateZ(${-DEPTH / 2}px)` }} />
        <span aria-hidden className="absolute -left-[3px] top-[144px] h-[54px] w-[5px] rounded-l-full bg-[#3A3F43]" style={{ transform: `translateZ(${-DEPTH / 2}px)` }} />
        <span aria-hidden className="absolute -right-[3px] top-[120px] h-[64px] w-[5px] rounded-r-full bg-[#3A3F43]" style={{ transform: `translateZ(${-DEPTH / 2}px)` }} />
        <PhoneFrame className="relative" style={{ transform: "translateZ(0.5px)" }}>
            <LazyVideo
              className="absolute inset-0 h-full w-full object-contain"
              src="/videos/soma-app-720.mp4"
              poster="/videos/soma-app-720-poster.jpg"
              aria-label="Somaアプリのデモ"
            />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.35)_0%,rgba(255,255,255,0)_32%,rgba(255,255,255,0)_70%,rgba(255,255,255,0.12)_100%)]" />
          </PhoneFrame>
      </div>

      {/* floating stickers */}
      <Sticker className="left-0 top-[18%] md:-left-4" delay="0s">
        <span className="h-2.5 w-2.5 rounded-full bg-soma-yellow ring-1 ring-[#164246]/30" /> ほっとした
      </Sticker>
      <Sticker className="right-0 top-[40%] md:-right-6" delay="-1.2s">
        <span className="h-2.5 w-2.5 rounded-full bg-[#1ECDCA]" /> 肩が軽い
      </Sticker>
      <Sticker className="bottom-[14%] left-[6%]" delay="-2.4s">
        <span className="rounded-full bg-soma-yellow px-2 py-0.5 text-[12px] font-bold text-[#164246]">3:00</span> 今日のケア完了
      </Sticker>
    </div>
  );
}

function Sticker({ className, delay, children }) {
  return (
    <div
      className={`app-bob absolute z-10 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 text-[14px] font-semibold text-[#164246] shadow-[0_14px_30px_-14px_rgba(22,66,70,0.4)] ring-1 ring-slate-900/[0.05] backdrop-blur ${className}`}
      style={{ animationDelay: delay }}
    >
      {children}
    </div>
  );
}
