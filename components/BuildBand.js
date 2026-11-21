"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { animate, cubicBezier, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import bg from "@/public/img/soma-cta-bg.png";

// Closing CTA band (modelled on the Base44 "Go ahead. Build it yourself." footer CTA):
//   1. the headline and the link first sit together in the middle of the band
//   2. once the band is on screen, it waits 0.5 seconds, then they part — headline up, link down —
//      as the image row opens from its centre line
//   3. then the tiles fade/scale in one after another
// Scrolling away closes it again (texts come back together, pictures disappear); coming back
// restarts the 0.5-second wait. The band has a FIXED height and its content is vertically centred,
// so the opening row pushes the two texts apart symmetrically without the band or page resizing.
// Background: g2 gradient artwork exactly as uploaded (public/img/soma-cta-bg.png: the area visible on the Desktop/SVG/g2port.svg artboard, extracted losslessly with no colour changes; full resolution).

function Handle({ className }) {
  return <span aria-hidden className={`absolute h-[7px] w-[7px] bg-[#0d1b2a] ${className}`} />;
}

function StatsCard() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#FAFF77] p-3 text-[#0d1b2a]">
      <div className="flex items-center gap-3 text-[11px] font-semibold">
        <span>−18% <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#407FEB] align-middle" /></span>
        <span>+3% <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#1ECDCA] align-middle" /></span>
      </div>
      <p className="text-[11px] font-semibold">週間ストレス推移</p>
      <svg viewBox="0 0 160 60" className="h-[58px] w-full" aria-hidden>
        <path d="M0 40 C20 30 30 48 50 36 S80 18 100 30 S135 10 160 16" fill="none" stroke="#407FEB" strokeWidth="2" />
        <path d="M0 50 C25 44 40 52 60 46 S95 38 115 42 S145 30 160 34" fill="none" stroke="#1ECDCA" strokeWidth="2" strokeDasharray="3 3" />
      </svg>
    </div>
  );
}

function IconTile() {
  return (
    <div className="grid h-full w-full place-items-center bg-[#62C9C8]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/soma-blob.svg" alt="" className="h-[70%] w-auto" />
    </div>
  );
}

function BarsTile() {
  const bars = [30, 52, 40, 68, 48, 80, 60];
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#CFF3EE] p-2.5">
      <p className="text-[9px] font-semibold text-[#0d1b2a]">自律神経</p>
      <div className="flex h-[40%] items-end gap-[3px]">
        {bars.map((h, i) => (
          <span key={i} className="flex-1 bg-[#1ECDCA]" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="aspect-square rounded-full bg-[#0d1b2a]/80" />
        ))}
      </div>
    </div>
  );
}

function Photo({ src }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt="" className="h-full w-full object-cover" />;
}

// width / height in px at desktop; "top" items are short and hang from the top of the row.
const TILES = [
  { w: 200, h: 156, el: <StatsCard /> },
  { w: 72, h: 72, top: true, el: <IconTile /> },
  { w: 150, h: 156, el: <Photo src="/placeholders/person-1.svg" /> },
  { w: 66, h: 156, el: <BarsTile /> },
  { w: 130, h: 156, el: <Photo src="/placeholders/person-2.svg" /> },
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
    <motion.div
      className="overflow-hidden"
      style={{ width: t.w, height: t.h, opacity, scale, transformOrigin: t.top ? "top center" : "center" }}
    >
      {t.el}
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
  const handles = useTransform(p, [0.28, 0.42], [0, 1]);

  return (
    <section ref={ref} className="relative overflow-hidden text-white [text-shadow:0_1px_2px_rgba(13,27,42,0.22),0_0_28px_rgba(13,27,42,0.2)]">
      {/* unoptimized: serve the full-resolution, high-quality JPG as-is (Next's resize + q75 re-encode
          visibly softened the gradient). */}
      <Image src={bg} alt="" fill unoptimized placeholder="blur" className="object-cover" />

      <div className="relative mx-auto flex h-[560px] max-w-[1180px] flex-col items-center justify-center px-6 text-center sm:h-[620px] md:h-[680px]">
        <h2 className="text-[34px] font-semibold leading-[1.25] tracking-[0.02em] md:text-[56px]">
          さあ、はじめよう。
          <br />
          やさしい職場を、
          <br className="md:hidden" />
          自分たちの手で。
        </h2>

        {/* Row frame: its height grows with scroll (pushing the text apart). The row inside stays
            vertically centred and is clipped by the frame, so it's revealed from the middle out. */}
        <motion.div
          className="relative my-6 [--k:0.52] sm:[--k:0.85] md:my-8 md:[--k:1]"
          style={{ width: `calc(${ROW_W}px * var(--k))`, height: `calc(${ROW_H}px * var(--k) * var(--open))`, "--open": open }}
        >
          <motion.div style={{ opacity: handles }}>
            <Handle className="-left-[3px] -top-[3px]" />
            <Handle className="-right-[3px] -top-[3px]" />
            <Handle className="-bottom-[3px] -left-[3px]" />
            <Handle className="-bottom-[3px] -right-[3px]" />
          </motion.div>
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
          <span className="underline decoration-[3px] underline-offset-[10px] transition-[text-decoration-color] duration-700 group-hover:decoration-[#0d1b2a] md:decoration-4 md:underline-offset-[14px]">
            デモを依頼する
          </span>
        </Link>
      </div>
    </section>
  );
}
