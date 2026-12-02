"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Rv from "./Rv";
import Marquee from "./Marquee";
import SectionHeading from "./SectionHeading";
import { BTN_OUTLINE } from "./buttons";

// VOICES (研究 page; replaced the EVIDENCE data cards). Layout modelled on daico.co.jp's
// 強み block: fits in one screen on desktop (window height minus the header, max 760px; on short
// windows the intro hides and spacing tightens) — short copy on the left, vertically centred;
// on the right a wall of two image columns scrolling in opposite directions, bleeding off the
// right edge of the screen (photos in public/img/voices), four of the photos carrying a small mascot
// pose in a corner notch (public/img/mascot), like the hero photo. The wall never pauses on hover. The three quotes share one card and rotate (6 s, fade; dots to pick,
// hover pauses), so the section stays short.
//
// IMPORTANT: the quotes are paraphrased, anonymised summaries of comments posted in an online
// community by people practising somatic therapy. They are NOT Soma users and must never be
// presented as Soma testimonials. Get the authors' permission before publishing.
const VOICES = [
  {
    q: "4〜5回目のセッションのころから、気持ちが揺れている自分に、自分で気づけるようになりました。",
    d: "長いあいだ、動画や空想に何時間も逃げ込んでしまう状態に悩んでいた方。いまは、3〜5分のソマティック・エクササイズで神経系を落ち着かせるのが日課です。",
    who: "ソマティック・セラピーを受けている方（A）",
  },
  {
    q: "毎回、グラウンディングで始まり、リラクゼーションで終わる。だから安心して、次のセッションを楽しみにできます。",
    d: "一度にたくさん向き合うのではなく、少しずつ進める「タイトレーション」を大切に。セッションの合間に気持ちが落ち込まないことも、目標のひとつだそうです。",
    who: "ソマティック・セラピーを受けている方（A）",
  },
  {
    q: "変化を感じるまでの時間は、人それぞれ。どんな状態でも、それで大丈夫です。",
    d: "初回で変化を感じる人もいれば、神経系が安心を見つけるまで時間がかかる人も。静かで安心できる環境と、信頼できる伴走者のもとで続けることが大切だといいます。",
    who: "ソマティック・プラクティスの実践者（B）",
  },
];

// Image wall photos (public/img/voices, resized from the originals). [file, crop ratio, focus x%].
// Four photos carry a mascot pose in a page-coloured corner notch: [.., corner, pose].
const COL_A = [["v01", "aspect-[4/3]", 60], ["v03", "aspect-[4/5]", 58], ["v05", "aspect-square", 62, "tl", "/img/mascot-work.svg"], ["v07", "aspect-[4/5]", 62, "tr", "/img/mascot/reading.svg"], ["v09", "aspect-[4/3]", 50], ["v11", "aspect-square", 55]];
const COL_B = [["v02", "aspect-[4/5]", 75, "bl", "/img/mascot/suit.svg"], ["v04", "aspect-[4/3]", 35], ["v06", "aspect-square", 50], ["v08", "aspect-[4/3]", 50], ["v10", "aspect-[4/5]", 50, "br", "/img/mascot/desk.svg"], ["v12", "aspect-square", 55]];

// Corner notch geometry per corner: the notch box, its rounded inner corner, and the two concave
// pieces (radial-gradient, radius 20px) where the photo's edges meet the notch.
const MIST = "#FFFFFF"; // page colour (the notch blends into the page)
const NOTCH = {
  tl: { box: "left-0 top-0 rounded-br-[20px]", a: "left-full top-0", b: "left-0 top-full", at: "100% 100%" },
  tr: { box: "right-0 top-0 rounded-bl-[20px]", a: "right-full top-0", b: "right-0 top-full", at: "0% 100%" },
  bl: { box: "bottom-0 left-0 rounded-tr-[20px]", a: "bottom-0 left-full", b: "bottom-full left-0", at: "100% 0%" },
  br: { box: "bottom-0 right-0 rounded-tl-[20px]", a: "bottom-0 right-full", b: "bottom-full right-0", at: "0% 0%" },
};

function WallPhoto({ f, ratio, x, corner, pose }) {
  const n = corner && NOTCH[corner];
  const concave = n && { background: `radial-gradient(circle at ${n.at}, transparent 19.5px, ${MIST} 20px)` };
  return (
    <div className={`relative w-full overflow-hidden rounded-[24px] ${ratio}`}>
      <Image src={`/img/voices/${f}.webp`} alt="" fill sizes="(min-width: 1024px) 320px, 50vw" className="object-cover" style={{ objectPosition: `${x}% 50%` }} />
      {n && (
        <div className={`absolute h-[84px] w-[84px] bg-white ${n.box}`}>
          <span aria-hidden className={`absolute h-5 w-5 ${n.a}`} style={concave} />
          <span aria-hidden className={`absolute h-5 w-5 ${n.b}`} style={concave} />
          <Mascot src={pose} className="absolute inset-[8px] h-[68px] w-[68px] object-contain" delay={(f.charCodeAt(2) % 4) * 0.7} />
        </div>
      )}
    </div>
  );
}

// Small mascot poses (public/img/mascot): little, bobbing gently.
function Mascot({ src, className = "", delay = 0 }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" aria-hidden loading="lazy" decoding="async" draggable={false} className={`mascot-bob pointer-events-none select-none ${className}`} style={{ animationDelay: `${delay}s` }} />
  );
}

function QuoteRotator() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % VOICES.length), 6000);
    return () => clearInterval(id);
  }, [paused, i]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {/* All quotes share one grid cell, so the card is as tall as the longest one (no jumping). */}
      <div className="grid rounded-[20px] bg-white px-6 py-6 shadow-soft ring-1 ring-slate-900/[0.05] md:px-8" aria-live="polite">
        {VOICES.map((v, n) => (
          <figure
            key={n}
            aria-hidden={n !== i}
            className={`[grid-area:1/1] transition-opacity duration-700 ${n === i ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <blockquote className="text-[16px] font-bold leading-[1.8] tracking-[0.08em] text-slate-900">
              <span aria-hidden className="mr-1 text-[#1ECDCA]">“</span>
              {v.q}
              <span aria-hidden className="ml-0.5 text-[#1ECDCA]">”</span>
            </blockquote>
            <p className="mt-3 hidden text-[14px] leading-[2] tracking-[0.04em] text-slate-600 [@media(min-height:940px)]:block">{v.d}</p>
            <figcaption className="mt-3 flex items-center gap-2 text-[12px] tracking-[0.1em] text-slate-400">
              <span aria-hidden className="h-px w-5 bg-[#1ECDCA]/60" />
              {v.who}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        {VOICES.map((_, n) => (
          <button
            key={n}
            type="button"
            onClick={() => setI(n)}
            aria-label={`声 ${n + 1} を表示`}
            aria-current={n === i}
            className={`h-1.5 rounded-full transition-all duration-500 ${n === i ? "w-8 bg-[#1ECDCA]" : "w-1.5 bg-slate-900/15 hover:bg-slate-900/30"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function Voices() {
  return (
    <section id="voices" className="relative scroll-mt-28 overflow-x-clip pt-36 md:pt-44">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-3 lg:h-[calc(100svh-120px)] lg:max-h-[760px] lg:min-h-[500px] lg:grid-cols-2 lg:gap-10">
        {/* Copy: vertically centred in the one-screen block */}
        <div className="flex flex-col justify-center">
          {/* Heading with the coffee mascot standing right beside the title */}
          <div className="relative">
            <SectionHeading eyebrow="体験者の声" title="VOICES" />
            {/* Stands right after the "VOICES" title (title ≈ 130px wide on mobile, ≈ 235px from md),
                still, no bob. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/mascot/coffee.svg" alt="" aria-hidden loading="lazy" decoding="async" draggable={false} className="pointer-events-none absolute bottom-0 left-[170px] h-[80px] w-auto select-none md:left-[300px] md:h-[104px]" />
          </div>
          <div className="mt-8 px-5 md:px-10 lg:px-5 [@media(max-height:720px)]:mt-5">
            <Rv type="fade" delay={0.16} className="relative">
              <QuoteRotator />
            </Rv>
            <Rv type="fade" delay={0.2} className="mt-6 [@media(max-height:720px)]:mt-4">
              <Link href="/concept" className={`inline-flex h-12 bg-white px-7 text-[15px] ${BTN_OUTLINE}`}>ソマティック・ケアとは？</Link>
              <p className="mt-4 text-[11px] leading-[1.8] tracking-[0.04em] text-slate-400">
                ※ オンラインコミュニティに寄せられた体験者の声を要約・再構成したもので、Somaご利用者の声ではありません。感じ方には個人差があり、効果を保証するものではありません。
              </p>
            </Rv>
          </div>
        </div>

        {/* Scrolling image wall: fills the block's height; bleeds to the right screen edge */}
        <div className="relative h-[420px] lg:h-full">
          <div
            className="absolute inset-0 grid grid-cols-2 gap-5 px-3 lg:pl-6 lg:pr-0"
            style={{ marginRight: "min(0px, calc((1280px - 100vw) / 2))" }}
          >
            <Marquee vertical duration={46} className="h-full">
              {COL_A.map(([f, r, x, c, m]) => <WallPhoto key={f} f={f} ratio={r} x={x} corner={c} pose={m} />)}
            </Marquee>
            <Marquee vertical reverse duration={54} className="h-full">
              {COL_B.map(([f, r, x, c, m]) => <WallPhoto key={f} f={f} ratio={r} x={x} corner={c} pose={m} />)}
            </Marquee>
          </div>
        </div>
      </div>
    </section>
  );
}
