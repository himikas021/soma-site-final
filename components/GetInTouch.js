"use client";
import { RvHeading } from "./Rv";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";

// "Get In Touch" closing section for 人事ご担当者さまへ, laid out like goodpatch.com/ja's contact block:
// a huge headline, three large translucent circles (goodpatch's arrangement, kept clear of the
// headline) and, behind them, a video of two hands reaching out and joining, scrubbed by scroll.
// Background: the hands artwork's own gradient (colours sampled from the hands artwork):
// sky blue across the top, aqua through the middle, warm yellow pooling at the lower left. It fills
// any area the video doesn't cover.
const BG = [
  "radial-gradient(45% 40% at 8% 85%, rgba(253,217,107,0.95) 0%, rgba(253,217,107,0) 70%)",
  "radial-gradient(30% 35% at 100% 55%, rgba(220,232,180,0.8) 0%, rgba(220,232,180,0) 70%)",
  "linear-gradient(180deg, #8CD6F6 0%, #6ED7F5 45%, #7EE6EC 70%, #A8E3D2 100%)",
].join(", ");

// The hands: public/img/hands/join-1920.mp4 (5 s, 1920 × 1080 re-encode of the 2560 × 1440 join.mp4, itself upscaled from the 720p Gemini clip with
// denoise + Lanczos + edge sharpening, silent, keyframe every 6 frames so it scrubs smoothly). The stage is 16:9 (≈ one screen tall) and the video
// is shown whole at 100% (no zoom). The stage is pinned to the screen while scrolling: the join plays
// over the first part of the pinned scroll, then the clasp holds for the rest; scrolling back
// reverses it. Top and bottom edges fade into the matching CSS gradient.
// Long, eased fades at the top and bottom so the arms dissolve gradually into the background instead of
// stopping at the video's edge (several stops approximate an ease-in-out curve).
const VIDEO_FADE =
  "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.08) 6%, rgba(0,0,0,0.3) 13%, rgba(0,0,0,0.65) 21%, #000 30%, #000 68%, rgba(0,0,0,0.65) 78%, rgba(0,0,0,0.3) 87%, rgba(0,0,0,0.08) 94%, transparent 100%), " +
  "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.3) 5%, rgba(0,0,0,0.75) 11%, #000 18%, #000 82%, rgba(0,0,0,0.75) 89%, rgba(0,0,0,0.3) 95%, transparent 100%)";

const CARDS = [
  {
    en: "Contact", t: "お問い合わせ", d: "まずはお気軽に\nご相談ください。", href: "/demo",
    // centre (vw, on the stage) and diameter — arrangement taken from the goodpatch reference
    cx: 35, cy: 27, size: "clamp(200px, 22vw, 420px)",
    tone: "bg-[#1ECDCA]/60 text-white ring-1 ring-white/40", sub: "text-white/90", arrow: "bg-white text-[#17A9A6]",
  },
  {
    en: "Downloads", t: "資料請求", d: "導入事例や料金など、\n詳しい資料をご用意しています。", href: "/demo",
    cx: 56.5, cy: 31.5, size: "clamp(180px, 19vw, 370px)",
    tone: "bg-[#67C1E3]/55 text-white ring-1 ring-white/40", sub: "text-white/90", arrow: "bg-white text-[#3AA9D2]",
  },
  {
    en: "Pricing", t: "料金体系", d: "プランや料金について\nお気軽にご相談ください。", href: "/demo",
    cx: 45.5, cy: 44.5, size: "clamp(160px, 16vw, 310px)",
    tone: "bg-white/85 text-slate-900 ring-1 ring-slate-900/[0.06]", sub: "text-slate-600", arrow: "bg-[#1ECDCA] text-white",
    compact: true, // smallest circle: smaller type + more inner padding so nothing crowds the edge
  },
];

function Circle({ c, className = "", style }) {
  return (
    <Link
      href={c.href}
      style={style}
      className={`group grid place-items-center rounded-full text-center shadow-[0_30px_70px_-30px_rgba(20,110,120,0.45)] backdrop-blur-md transition duration-300 hover:scale-[1.03] ${c.tone} ${className}`}
    >
      <span className={`flex flex-col items-center text-center ${c.compact ? "px-[13%]" : "px-8"}`}>
        <span className={`font-semibold tracking-[0.12em] opacity-90 ${c.compact ? "text-[12px]" : "text-[14px]"}`}>{c.en}</span>
        <span className={`font-bold tracking-[0.08em] ${c.compact ? "mt-1 text-[22px] md:text-[clamp(20px,1.7vw,30px)]" : "mt-2 text-[26px] md:text-[clamp(26px,2.4vw,40px)]"}`}>{c.t}</span>
        <span className={`whitespace-pre-line leading-[1.8] tracking-[0.04em] ${c.compact ? "mt-2 text-[11px] tracking-[0.02em]" : "mt-3 text-[13px] md:text-[14px]"} ${c.sub}`}>{c.d}</span>
        <span className={`${c.compact ? "mt-3 h-9 w-9" : "mt-5 h-11 w-11"} grid place-items-center rounded-full shadow-sm transition-transform duration-300 group-hover:translate-x-1 ${c.arrow}`}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </span>
    </Link>
  );
}

export default function GetInTouch() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  // Pinned: the outer wrapper is ~2.6 screens tall and the stage sticks to the screen inside it.
  // Progress 0 → 1 over the pinned scroll; the first 55% plays the join, the rest holds the clasp
  // so the hands stay together for a while before the page moves on.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const PLAY = 0.45;
  const video = useRef(null);

  // Scrub the clip with the scroll position (reduced motion: show the joined hands straight away).
  const seek = (p) => {
    const v = video.current;
    if (!v || !v.duration) return;
    const t = reduce ? v.duration - 0.05 : Math.min(Math.max(p / PLAY, 0), 1) * (v.duration - 0.05);
    if (Math.abs(v.currentTime - t) > 0.01) v.currentTime = t;
  };
  useMotionValueEvent(scrollYProgress, "change", seek);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const ready = () => seek(scrollYProgress.get());
    v.addEventListener("loadedmetadata", ready);
    if (v.readyState >= 1) ready();
    return () => v.removeEventListener("loadedmetadata", ready);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  // Start buffering the whole clip when the section comes within ~1 screen of the viewport.
  useEffect(() => {
    const v = video.current;
    const el = ref.current;
    if (!v || !el || !("IntersectionObserver" in window)) {
      if (v) v.preload = "auto";
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        v.preload = "auto";
        if (v.readyState < 3) v.load();
      },
      { rootMargin: "100% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      // Runs on under the footer's character row (footer top ≈ 206px mobile / 268px desktop is
      // transparent), so the gradient continues right down to the footer band.
      className="relative -mb-[206px] overflow-x-clip pb-[206px] pt-16 md:-mb-[268px] md:pb-[268px] md:pt-12"
      style={{ background: BG }}
    >
      <div ref={ref} className="relative h-[300svh]">
      <div className="sticky top-0 flex h-[100svh] items-center">
      <div className="relative h-[56.25vw] w-full">
        {/* Hands joining (scroll-scrubbed video) */}
        <video
          ref={video}
          src="/img/hands/join-1920.mp4"
          poster="/img/hands/join-poster-1920.jpg"
          muted
          playsInline
          // Only the metadata at first; the full clip starts buffering once the section is about a
          // screen away (effect below), so it doesn't compete with the page's first load.
          preload="metadata"
          aria-hidden
          tabIndex={-1}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{ WebkitMaskImage: VIDEO_FADE, maskImage: VIDEO_FADE, WebkitMaskComposite: "source-in", maskComposite: "intersect" }}
        />

        {/* Headline */}
        <div className="absolute left-[4vw] top-[1vw] z-10">
          <p className="flex items-center gap-3 text-[14px] font-semibold tracking-[0.2em] text-white [text-shadow:0_1px_8px_rgba(20,90,120,0.35)] md:text-[15px]">
            <span aria-hidden className="h-px w-7 bg-white/80" />
            お問い合わせ
          </p>
          <RvHeading as="h2" text={"Get\u00a0In\u00a0Touch"} className="mt-2 whitespace-nowrap text-[10vw] font-bold leading-[0.95] tracking-[-0.02em] text-white [text-shadow:0_2px_30px_rgba(20,90,120,0.28)]" />
        </div>

        {/* Circles (desktop): goodpatch's arrangement */}
        {CARDS.map((c) => (
          <div
            key={c.t}
            className="absolute z-20 hidden md:block"
            style={{ left: `${c.cx}vw`, top: `${c.cy}vw`, width: c.size, height: c.size, transform: "translate(-50%, -50%)" }}
          >
            <Circle c={c} className="h-full w-full" />
          </div>
        ))}
      </div>
      </div>
      </div>

      {/* Circles (mobile): stacked under the stage */}
      <ul className="relative z-20 -mt-[8vw] flex flex-col items-center gap-5 px-6 pb-20 md:hidden">
        {CARDS.map((c) => (
          <li key={c.t}>
            <Circle c={c} className="h-[260px] w-[260px]" />
          </li>
        ))}
      </ul>
      {/* Breathing room between the hands and the footer: a portrait-image height (≈ 4:3 of the
          width on phones, capped to about a screen on desktop) of open gradient */}
      <div className="h-[45vw] md:h-[35svh]" />
    </section>
  );
}
