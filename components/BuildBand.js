"use client";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import bg from "@/public/img/soma-cta-bg.jpg";

// Closing CTA band (modelled on the Base44 "Go ahead. Build it yourself." footer CTA), scroll-driven:
//   1. as the band scrolls in, the headline and the link sit together in the middle
//   2. scrolling on, they part — headline up, link down — as the image row opens from its centre line
//   3. then the tiles fade/scale in one after another
// Everything is tied to scroll position, so scrolling back reverses it.
// Background: g2 gradient artwork (public/img/soma-cta-bg.jpg, cropped from Desktop/SVG/g2port.svg).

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

function RevealTile({ t, i, progress }) {
  // Tiles appear only once the row is mostly open, staggered left to right.
  const start = 0.55 + i * 0.07;
  const opacity = useTransform(progress, [start, start + 0.12], [0, 1]);
  const scale = useTransform(progress, [start, start + 0.16], [0.82, 1]);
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
  // 0 when the band's top reaches the bottom of the screen, 1 when its centre is at screen centre.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const p = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));
  // Row opening (0 → 1) over the first part of the scroll; the text parts as the row grows.
  const open = useTransform(p, [0.25, 0.65], [0, 1], { clamp: true });
  const handles = useTransform(p, [0.55, 0.7], [0, 1]);

  return (
    <section ref={ref} className="relative overflow-hidden text-[#14bddb]">
      <Image src={bg} alt="" fill placeholder="blur" sizes="100vw" className="object-cover" />

      <div className="relative mx-auto flex max-w-[1180px] flex-col items-center px-6 py-24 text-center md:py-28">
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
