"use client";
import { RvHeading } from "./Rv";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, cubicBezier, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import bg from "@/public/img/soma-cta-bg-fresh-strong-2560.jpg";

// Closing CTA band (modelled on the Base44 "Go ahead. Build it yourself." footer CTA):
//   1. the headline and the link first sit together in the middle of the band
//   2. once the band is on screen, it waits 0.5 seconds, then they part — headline up, link down —
//      as the image row opens from its centre line
//   3. then the tiles fade/scale in one after another
// Scrolling away closes it again (texts come back together, pictures disappear); coming back
// restarts the 0.5-second wait. The band has a FIXED height and its content is vertically centred,
// so the opening row pushes the two texts apart symmetrically without the band or page resizing.
// Background: the g2 artwork (public/img/soma-cta-bg.png, from Desktop/SVG/g2port.svg) keeps only its light/shade (the wave); every pixel is repainted along a clean palette ramp #1ECDCA → aqua → mint → white (sky blue toward the top right), plus soft #FAFF77 glows on the light areas only, so there are no muddy greys. This band has white text, so it uses the stronger version (soma-cta-bg-fresh-strong.png); StoryBand uses the airier soma-cta-bg-fresh.png. Older versions kept for reverting.
// 2026-11-28: in soma-cta-bg-fresh-strong.png the yellow glow on the left was turned white and a faint #FAFF77 glow added at the lower right (script kept outside the repo in ~/Desktop/soma-site-reference). The previous version is soma-cta-bg-fresh-strong-yellowleft.png.


function Sticker({ src, alt }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-contain" draggable={false} />;
}

// Illustrated stickers (from Desktop/SVG/Layer_1*.svg), each sized to its own aspect ratio.
// width / height in px at desktop; all stickers share the same top line (the row is items-start).
const TILES = [
  { w: 170, h: 156, src: "/img/cta-meditate.svg", alt: "瞑想するSomaのキャラクター" },
  { w: 72, h: 72, src: "/img/cta-tea.svg", alt: "お茶を飲むSomaのキャラクター" },
  { w: 109, h: 156, src: "/img/cta-camera.svg", alt: "カメラを構えるSomaのキャラクター" },
  { w: 101, h: 130, src: "/img/cta-pond.svg", alt: "池に浮かぶSomaのキャラクター" },
  { w: 173, h: 112, src: "/img/cta-sleep.svg", alt: "枕で眠るSomaのキャラクター" },
];

const GAP = 8;
const ROW_H = 156;
const ROW_W = TILES.reduce((sum, t) => sum + t.w, 0) + GAP * (TILES.length - 1);

// Snappy ease-out with a small overshoot, for a bolder, more decisive motion.
const POP = cubicBezier(0.34, 1.45, 0.64, 1);

function RevealTile({ t, i, progress }) {
  // Tiles appear only once the row is mostly open, staggered left to right.
  // Tiles pop in strictly one after another (each finishes before the next starts).
  const start = 0.42 + i * 0.11;
  const opacity = useTransform(progress, [start, start + 0.06], [0, 1]);
  const scale = useTransform(progress, [start, start + 0.1], [0.6, 1], { ease: POP });
  return (
    <motion.div style={{ width: t.w, height: t.h, opacity, scale, transformOrigin: "top center" }}>
      <Sticker src={t.src} alt={t.alt} />
    </motion.div>
  );
}

export default function BuildBand() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  // Animation progress 0 → 1, played on a timer rather than scrubbed by scroll.
  const p = useMotionValue(reduce ? 1 : 0);
  const inView = useInView(ref, { amount: 0.5 });

  useEffect(() => {
    if (reduce) { p.set(1); return; }
    let anim;
    let timer;
    if (inView) {
      // Wait 0.5 s after the band comes into view, then play the opening.
      timer = setTimeout(() => {
        anim = animate(p, 1, { duration: 1.6, ease: "linear" });
      }, 500);
    } else {
      // Leaving the band: close back up from wherever it is.
      anim = animate(p, 0, { duration: 1, ease: "linear" });
    }
    return () => { clearTimeout(timer); anim?.stop(); };
  }, [inView, reduce, p]);

  // Row opening (0 → 1) over the first part of the animation; the text parts as the row grows.
  // Fast and bold: the texts snap apart in ~0.6 s with a slight overshoot.
  const open = useTransform(p, [0, 0.375], [0, 1], { ease: POP });

  return (
    <section ref={ref} className="relative overflow-hidden text-white [text-shadow:0_1px_2px_rgba(22,120,128,0.18),0_0_20px_rgba(30,150,158,0.14)]">
      {/* unoptimized: serve the full-resolution, high-quality JPG as-is (Next's resize + q75 re-encode
          visibly softened the gradient). */}
      <Image src={bg} alt="" fill unoptimized placeholder="blur" className="object-cover" />

      <div className="relative mx-auto flex h-[560px] max-w-[1280px] flex-col items-center justify-center px-8 md:px-[52px] lg:px-8 text-center sm:h-[620px] md:h-[680px]">
        <RvHeading
          as="h2"
          parts={["さあ、はじめよう。\nやさしい職場を、", { br: "md:hidden" }, "自分たちの手で。"]}
          className="text-[34px] font-semibold leading-[1.25] tracking-[0.02em] md:text-[56px]"
        />

        {/* Row frame: its height grows with scroll (pushing the text apart). The row inside stays
            vertically centred and is clipped by the frame, so it's revealed from the middle out. */}
        <motion.div
          className="relative my-6 [--k:0.52] sm:[--k:0.85] md:my-8 md:[--k:1]"
          style={{ width: `calc(${ROW_W}px * var(--k))`, height: `calc(${ROW_H}px * var(--k) * var(--open))`, "--open": open }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="absolute left-0 top-1/2 flex items-start"
              style={{ width: ROW_W, height: ROW_H, gap: GAP, transform: "translateY(-50%) scale(var(--k))", transformOrigin: "left center" }}
            >
              {TILES.map((t, i) => (
                <RevealTile key={i} t={t} i={i} progress={p} />
              ))}
            </div>
          </div>
        </motion.div>

        <Link href="/demo" className="group inline-flex items-center gap-4 text-[32px] font-semibold tracking-[0.02em] md:text-[52px]">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="mb-1 shrink-0 transition-transform duration-700 ease-out group-hover:translate-x-1">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 12h8M13 8l4 4-4 4" />
          </svg>
          <span className="underline decoration-[3px] underline-offset-[10px] md:decoration-4 md:underline-offset-[14px]">
            お問合せ
          </span>
        </Link>
      </div>
    </section>
  );
}
