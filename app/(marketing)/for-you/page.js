import Image from "next/image";
import MeshGradient from "@/components/MeshGradient";
import Link from "next/link";
import Rv, { Lines } from "@/components/Rv";
import { BtnDot } from "@/components/buttons";

export const metadata = { title: "あなたへ | Soma" };

// "For You" (employee page), laid out like yamatoen.or.jp: lots of air, large, calm Japanese copy
// that fades up line by line, rows that alternate text / illustration, soft organic shapes, and a
// wave that rolls into a closing band. Palette: mist #F5FBFC, teal #1ECDCA / #62C9C8, sky #67C1E3,
// blue #407FEB, yellow #FAFF77.
//
// Five parts explain how somatic care helps: 01 stress & trauma, 02 sleep, 03-05 shoulder / chest /
// back. Copy is deliberately simple and avoids promising medical treatment (see the note at the
// bottom of the page); have it checked before launch.

const PARTS = [
  {
    n: "01",
    tags: ["トラウマ", "慢性的なストレス", "言葉にできない気持ち"],
    title: "「見えないストレス」を、\n体から手放す",
    lines: [
      "頭で考えすぎる前に、まずは体を動かす。",
      "微細なムーブメント（動き）を通して、心の中に溜まった不安やプレッシャーを自然に解きほぐします。",
    ],
    art: "stress",
  },
  {
    n: "02",
    tags: ["寝つけない", "夜中に目が覚める"],
    title: "睡眠の質を改善し、\n深く穏やかな眠りへ導く",
    lines: [
      "常にオンになっている交感神経を、ソマティックなアプローチでリセット。",
      "就寝前に自律神経の波を整えることで、心地よく深い眠りをサポートします。",
    ],
    art: "sleep",
  },
  {
    n: "03",
    tags: ["肩こり"],
    title: "無意識の「力み」を抜き、\n肩をふっと軽くする",
    lines: [
      "緊張や焦りからくる、肩周りの無意識のこわばり。",
      "痛みを無理にほぐすのではなく、体が安心感を取り戻すことで、自然と肩の力が抜けていきます。",
    ],
    art: "肩",
  },
  {
    n: "04",
    tags: ["胸のつかえ"],
    title: "ストレスによる息苦しさを\n手放し、胸をすっと軽くする",
    lines: [
      "ストレスを感じると、無意識のうちに呼吸は浅く、胸は閉じてしまいます。",
      "心臓周辺の緊張を優しくほどき、深く穏やかな呼吸を取り戻します。",
    ],
    art: "胸",
  },
  {
    n: "05",
    tags: ["腰痛"],
    title: "こわばった背中と腰に、\nしなやかさを取り戻す",
    lines: [
      "働き詰めの姿勢と感情の重圧は、背骨や腰に蓄積されます。",
      "無理なストレッチではなく、自分自身の心地よいペースで、本来の体のしなやかさを回復させます。",
    ],
    art: "腰",
  },
];

// Small yellow four-point star (twinkles via CSS).
function Star({ className, style }) {
  return (
    <svg viewBox="0 0 24 24" className={`fy-twinkle absolute ${className}`} style={style} aria-hidden>
      <path d="M12 0c.9 6.6 4.4 10.4 12 12-7.6 1.6-11.1 5.4-12 12-.9-6.6-4.4-10.4-12-12C7.6 10.4 11.1 6.6 12 0Z" fill="#FAFF77" stroke="#3D5864" strokeWidth="1" />
    </svg>
  );
}

function Art({ kind }) {
  if (kind === "stress") {
    return (
      <div className="relative mx-auto w-full max-w-[420px] py-4">
        <span aria-hidden className="fy-blob absolute inset-x-[2%] bottom-[2%] top-[30%] bg-gradient-to-br from-[#FAFF77]/60 via-[#8FE3D6]/50 to-[#67C1E3]/40" />
        <Image
          src="/img/foryou-01.png"
          alt="腕を組んで、瞑想するSomaのキャラクターを見下ろす人のイラスト"
          width={1060}
          height={1370}
          className="fy-breathe relative h-auto w-full"
          sizes="(min-width: 768px) 420px, 90vw"
        />
      </div>
    );
  }
  if (kind === "sleep") {
    return (
      <div className="relative mx-auto w-full max-w-[540px] py-6">
        <span aria-hidden className="fy-blob absolute inset-x-[4%] inset-y-[8%] bg-gradient-to-br from-[#67C1E3]/35 via-[#8FE3D6]/45 to-[#FAFF77]/55" />
        <Image src="/img/foryou-sleep.png" alt="Somaのキャラクターに、やさしく布団をかけてあげる人のイラスト" width={1800} height={1230} className="fy-breathe relative h-auto w-full" sizes="(min-width: 768px) 540px, 100vw" />
        <Star className="left-[38%] top-[2%] h-5 w-5" style={{ "--tw": "0s" }} />
        <Star className="right-[4%] top-[18%] h-4 w-4" style={{ "--tw": "1.1s" }} />
        <Star className="right-[22%] top-[0%] h-3 w-3" style={{ "--tw": "2s" }} />
      </div>
    );
  }
  // Pain parts: the illustration (person + Soma mascot; transparent 350ppi exports from
  // Desktop/SVG/350ppi/*port.png, figure interiors made opaque) over a soft palette blob, like part 01.
  const pain = PAIN_ART[kind];
  return (
    <div className={`relative py-4 ${pain.box ?? "mx-auto w-full max-w-[440px]"}`}>
      <span aria-hidden className="fy-blob absolute inset-x-[2%] bottom-[2%] top-[28%] bg-gradient-to-br from-[#FAFF77]/55 via-[#8FE3D6]/45 to-[#67C1E3]/35" />
      <Image src={pain.src} alt={pain.alt} width={pain.w} height={pain.h} className="fy-breathe relative h-auto w-full" sizes={pain.sizes ?? "(min-width: 768px) 440px, 90vw"} />
    </div>
  );
}

const PAIN_ART = {
  // The shoulder scene is much wider than the others, so at the shared 440px width its people came out
  // ~25% smaller. It gets a wider box (580px on desktop ≈ the same figure height as 01/04/05, ~545px),
  // centred on its column and spilling evenly into the column gap / page padding.
  肩: {
    src: "/img/foryou-shoulder.png?v=2", w: 1483, h: 1396, alt: "肩をおさえて腕をのばす人と、手をふるSomaのキャラクターのイラスト",
    box: "left-1/2 w-[calc(100%+48px)] max-w-none -translate-x-1/2 md:w-[580px]",
    sizes: "(min-width: 768px) 580px, 100vw",
  },
  胸: { src: "/img/foryou-chest.png?v=3", w: 1069, h: 1396, alt: "胸に手をあてる人と、となりに座るSomaのキャラクターのイラスト" },
  腰: { src: "/img/foryou-back.png?v=2", w: 1150, h: 1396, alt: "腰に手をあてる人と、見上げるSomaのキャラクターのイラスト" },
};

// Type hierarchy in each part: title (h2, 36px regular weight, the 見出し; set apart by size, not boldness) > number (light gradient 40px, a
// marker) > body (16px) > tags (12px pills). Titles break at a 13-character max so the 36px
// line fits the ~500px desktop column (24px on phones fits a 326px column).
function Part({ p, i }) {
  const flip = i % 2 === 1; // alternate: text left / art right, then art left / text right
  return (
    <section className="mx-auto max-w-[1180px] px-8 py-20 md:px-[52px] md:py-28">
      <div className={`flex flex-col items-center gap-12 md:flex-row md:gap-20 ${flip ? "md:flex-row-reverse" : ""}`}>
        <div className="w-full md:w-1/2">
          <Rv type="fade">
            <p className="bg-gradient-to-r from-[#1ECDCA] to-[#407FEB] bg-clip-text text-[32px] font-light leading-none tracking-[0.04em] text-transparent md:text-[40px]">{p.n}</p>
          </Rv>
          <Rv type="fade" delay={0.08} className="mt-4 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="rounded-full bg-white px-3.5 py-1 text-[12px] tracking-[0.08em] text-slate-600 ring-1 ring-[#1ECDCA]/40">{t}</span>
            ))}
          </Rv>
          <Rv as="h2" type="fade" delay={0.14} className="mt-5 whitespace-pre-line text-[24px] font-normal leading-[1.5] tracking-[0.02em] text-slate-900 md:text-[36px]">
            {p.title}
          </Rv>
          <Rv as="p" type="lines" delay={0.2} className="mt-5 text-[15px] leading-[2.1] tracking-[0.08em] text-slate-600 md:text-[16px] [&_.ln+.ln]:mt-3">
            <Lines lines={p.lines} />
          </Rv>
        </div>
        <Rv type="fade" delay={0.1} className="w-full md:w-1/2">
          <Art kind={p.art} />
        </Rv>
      </div>
    </section>
  );
}

export default function ForYou() {
  return (
    <div className="overflow-hidden bg-soma-mist">
      {/* Hero: one short benefit + product headline (Hinge Health's "Get rapid migraine relief with
          Enso" pattern), a one-line explainer, centred (no CTA here; the closing band has it).
          Background: the same live WebGL gradient as the 使い方 banner (components/MeshGradient.js),
          but shape 2: a full-bleed vortex that slowly curls around the headline, deep teal at the
          centre, white only in the corners, no grain. All hero text is white. Bottom-edge fade: .fy-hero-fade in globals.css. */}
      {/* Same dimensions as the 使い方 hero banner (components/HowToUse.js: h-[320px] md:h-[420px], full width,
          running up behind the floating navbar); text is centred in the area below the navbar. */}
      <section className="relative isolate flex h-[320px] flex-col justify-center overflow-hidden px-6 pb-3 pt-[72px] text-center md:h-[420px] md:px-[52px] md:pb-6 md:pt-[84px]">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <MeshGradient shape={2} className="absolute inset-0 h-full w-full" />
          <span className="fy-hero-fade" />
        </div>
        <div className="relative mx-auto max-w-[880px]">
          <Rv type="fade">
            <p className="text-[12px] font-semibold tracking-[0.2em] text-white [text-shadow:0_1px_2px_rgba(10,110,108,0.55),0_0_16px_rgba(12,130,128,0.5)] md:text-[13px]">はたらくあなたへ</p>
          </Rv>
          <Rv as="h1" type="fade" delay={0.08} className="mt-3 text-[28px] font-semibold leading-[1.4] tracking-[0.06em] text-white [text-shadow:0_1px_2px_rgba(10,110,108,0.45),0_2px_24px_rgba(12,130,128,0.45)] md:mt-4 md:text-[52px] md:leading-[1.35]">
            からだのこわばりを、
            <br />
            Somaでほどく。
          </Rv>
          <Rv as="p" type="fade" delay={0.16} className="mx-auto mt-4 max-w-[560px] text-[14px] font-medium leading-[1.9] tracking-[0.06em] text-white [text-shadow:0_1px_2px_rgba(10,110,108,0.55),0_0_18px_rgba(12,130,128,0.5)] md:mt-5 md:text-[16px]">
            ストレス、眠り、肩・胸・腰の痛みに。
            <br />
            1日3分のソマティック・ケアで、からだからととのえます。
          </Rv>
        </div>
      </section>

      {PARTS.map((p, i) => (
        <Part key={p.n} p={p} i={i} />
      ))}

      {/* Wave into the closing band (yamatoen's rolling green hill, in Soma teal). */}
      <div className="relative mt-10">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="block h-[90px] w-full md:h-[160px]" aria-hidden>
          <defs>
            <linearGradient id="fyWave" x1="0" x2="1">
              <stop offset="0" stopColor="#1ECDCA" />
              <stop offset="0.6" stopColor="#67C1E3" />
              <stop offset="1" stopColor="#62C9C8" />
            </linearGradient>
          </defs>
          <path d="M0 70 C 240 10, 460 10, 720 90 S 1200 150, 1440 40 V160 H0 Z" fill="url(#fyWave)" />
        </svg>
        <div className="bg-gradient-to-r from-[#1ECDCA] via-[#67C1E3] to-[#62C9C8] pb-24 pt-6 text-white md:pb-32">
          <div className="mx-auto max-w-[1180px] px-8 text-center md:px-[52px]">
            {/* Closing CTA, after Hinge Health's "$0 cost to you / Build your care plan today / Check
                eligibility" block: eyebrow with a dot (the cost claim matches PricingStrip: employees
                pay nothing), headline, one supporting line, then the eligibility button. No eligibility
                page exists yet, so it goes to /demo, like the navbar button. */}
            <Rv type="fade">
              <p className="inline-flex items-center gap-2 text-[14px] font-semibold tracking-[0.12em] md:text-[15px]">
                <BtnDot />従業員の自己負担 0円
              </p>
            </Rv>
            <Rv as="h2" type="fade" delay={0.06} className="mt-4 text-[28px] font-medium leading-[1.6] tracking-[0.08em] md:text-[40px]">
              今日から、からだのケアをはじめよう。
            </Rv>
            <Rv as="p" type="fade" delay={0.12} className="mx-auto mt-4 max-w-[560px] text-[15px] leading-[2.1] tracking-[0.08em] text-white/90 md:text-[17px]">
              Somaは、会社の福利厚生として使えるプログラムです。
              <br className="hidden md:block" />
              あなたの勤務先が導入しているか、かんたんに確認できます。
            </Rv>
            <Rv type="fade" delay={0.18} className="mt-10 flex justify-center">
              <Link href="/demo" className="inline-flex h-14 items-center gap-2 rounded-full bg-white px-8 text-[17px] font-semibold text-[#14a3a0] shadow-[0_10px_24px_-10px_rgba(13,60,80,0.45)] transition hover:brightness-105 active:scale-[0.98]">
                利用資格を確認
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </Rv>
            <p className="mx-auto mt-14 max-w-[640px] text-[12px] leading-[2] tracking-[0.06em] text-white/80">
              ※Somaは医療行為・治療を目的としたものではありません。強い痛みや症状が続く場合、特に胸の痛みがある場合は、医療機関にご相談ください。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
