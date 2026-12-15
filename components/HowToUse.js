import Image from "next/image";
import Rv, { Lines } from "./Rv";
import SectionHeading from "./SectionHeading";
import { PHONE_BEZEL, PHONE_SCREEN } from "./PhoneFrame";
import Placeholder from "./Placeholder";
import MeshGradient from "./MeshGradient";

// Features page "HOW TO USE", laid out like GO's how-to-use block (go.goinc.jp): a wide photo
// banner with the big heading overlapping its bottom edge, then steps on white panels that bleed
// to alternating edges of the screen over a tinted page. Each step has a phone frame (placeholder
// for the app screen), a thin circled "STEP n" on the phone's corner, and the copy beside it.
// Type sizes/spacing follow GO: title 20px / 0.15em, body 16px / line-height 2 / 0.1em,
// notes 12.5px, step circle 120px. Motion: panels wipe in from their edge, phones and circles rise,
// copy fades up line by line.
//
// Replace each phone placeholder with an app screenshot (9:19.5) when ready.
// Steps (user's flow): 1 log in with a company email, 2 start a session and enter pain / focus
// areas, 3 link an Oura Ring or Apple Watch for instant updates, 4 keep track of health data.
const STEPS = [
  {
    title: "会社のメールアドレスでログイン",
    lines: [
      "Somaは、会社が導入するウェルビーイング・プログラムです。お勤め先の会社のメールアドレスで、アプリにログインします。",
      "個人で申し込む必要はありません。メールアドレスを入力するだけで、すぐに始められます。",
    ],
    extra: {
      title: "ご利用いただける方",
      text: "Somaを導入している企業・団体にお勤めの方",
    },
    note: "※会社のメールアドレスがわからない場合は、人事ご担当者さまにお問い合わせください。",
    screen: "アプリ画面：ログイン",
    img: "/img/howto-step1.webp",
  },
  {
    title: "セッションを始めて、気になる部分を入力",
    lines: [
      "ログインしたら、さっそくセッションを始めましょう。からだのイラストから、痛みや違和感のある部分、ととのえたい部分をタップして選びます。",
      "選んだ部分に合わせて、音楽とマイクロムーブメントのセッションがはじまります。きついトレーニングではなく、体力に自信がなくても続けられる、やさしい動きです。",
    ],
    extra: {
      title: "選べる部分の例",
      text: "気になるところを、いくつでも選べます。",
      chips: ["あたま", "かた", "むね", "おなか"],
    },
    screen: "アプリ画面：からだのチェックイン",
    img: "/img/howto-step2.webp",
  },
  {
    title: "Oura Ring・Apple Watchと連携",
    lines: [
      "お持ちのOura RingやApple Watchをアプリと連携すると、睡眠や心拍などのデータがすぐにアプリに反映されます。",
      "からだの変化をリアルタイムで受け取りながら、その日のあなたに合ったケアを続けられます。",
    ],
    extra: {
      title: "連携できるデバイス",
      text: "アプリの設定から、かんたんに連携できます。",
      chips: ["Oura Ring", "Apple Watch"],
    },
    screen: "アプリ画面：デバイス連携",
    img: "/img/howto-step3.webp",
  },
  {
    title: "健康データを記録・確認",
    lines: [
      "セッションの記録や、連携したデバイスのデータは、アプリの中でいつでも振り返ることができます。",
      "日々の小さな変化が見えることで、自分のペースでこころとからだをいたわる習慣が、自然と育っていきます。",
    ],
    note: "※人事ご担当者さまに共有されるのはチーム単位の集計データのみです。個人が特定されることはありません。",
    screen: "アプリ画面：健康データ",
    img: "/img/howto-step4.webp",
  },
];

// The ring draws itself once as a full 360deg circle (clockwise from the top) when it scrolls
// into view; the label fades in as the ring closes.
function StepCircle({ n }) {
  return (
    <Rv type="fade" delay={0.15} className="step-ring relative flex h-[96px] w-[96px] flex-col items-center justify-center text-slate-900 md:h-[120px] md:w-[120px]">
      <svg viewBox="0 0 120 120" aria-hidden className="absolute inset-0 h-full w-full -rotate-90">
        <circle cx="60" cy="60" r="59" fill="none" stroke="#334155" strokeWidth="1" pathLength="1" />
      </svg>
      <span className="step-ring-label text-[13px] font-semibold tracking-[0.25em] md:text-[15px]">STEP</span>
      <span className="step-ring-label mt-1 text-[13px] font-semibold md:text-[15px]">{n}</span>
    </Rv>
  );
}

// Phone frame with a screen placeholder (swap in an app screenshot).
function Phone({ label, n, img }) {
  return (
    <div className="relative mx-auto w-[220px] md:w-[248px]">
      {/* Layering: step circle behind (z-0), phone in front of everything (z-20) */}
      <div className="absolute -left-[56px] -top-[64px] z-0 md:-left-[72px] md:-top-[72px]">
        <StepCircle n={n} />
      </div>
      <Rv type="fade" delay={0.1} className={`relative z-20 rounded-[36px] p-[10px] ${PHONE_BEZEL}`}>
        <div aria-hidden className="mx-auto mb-2 mt-1 h-[4px] w-[44px] rounded-full bg-white/25" />
        {img ? (
          // App screenshot, cropped to the phone's screen from the top (status bar stays visible).
          <div className={`relative aspect-[9/19.5] overflow-hidden rounded-[26px] bg-[#F4FCFC] ${PHONE_SCREEN}`}>
            <Image src={img} alt={label} fill sizes="248px" className="object-cover object-top" />
          </div>
        ) : (
          <Placeholder label={label} ratio="aspect-[9/19.5]" className="rounded-[26px]" />
        )}
      </Rv>
    </div>
  );
}

function Copy({ s }) {
  return (
    <div>
      <Rv as="h3" type="fade" className="text-[18px] font-medium tracking-[0.15em] text-[#164246] md:text-[20px]">
        {s.title}
      </Rv>
      <Rv as="p" type="lines" delay={0.1} className="mt-6 text-[15px] leading-[2] tracking-[0.1em] text-slate-700 md:mt-8 md:text-[16px] [&_.ln+.ln]:mt-4">
        <Lines lines={s.lines} />
      </Rv>
      {s.extra && (
        <Rv type="fade" delay={0.2} className="mt-8 rounded-[16px] bg-soma-mist px-6 py-6 md:px-7">
          <p className="text-[15px] font-semibold tracking-[0.08em] text-[#164246] md:text-[16px]">{s.extra.title}</p>
          <p className="mt-3 text-[13px] leading-[1.8] tracking-[0.06em] text-slate-600">{s.extra.text}</p>
          {s.extra.chips && (
          <div className="mt-4 flex flex-wrap gap-2">
            {s.extra.chips.map((c) => (
              <span key={c} className="rounded-full bg-white px-4 py-1.5 text-[12px] font-semibold tracking-[0.08em] text-slate-700 ring-1 ring-slate-900/[0.06]">
                {c}
              </span>
            ))}
          </div>
          )}
        </Rv>
      )}
      {s.note && (
        <Rv as="p" type="fade" delay={0.25} className="mt-8 text-[12.5px] leading-[1.8] tracking-[0.06em] text-slate-500">
          {s.note}
        </Rv>
      )}
    </div>
  );
}

// Odd steps: panel bleeds to the left edge of the screen; phone left, copy right.
// Even steps: panel bleeds to the right edge; copy left, phone right.
// Every step's copy column is the same width (6 of 12 columns) with 56px padding on both sides, and
// the panel's inner edge sits exactly on the copy column's edge, so all four steps share one margin.
function Step({ s, i }) {
  const even = i % 2 === 1;
  return (
    <div className="relative mt-24 md:mt-28">
      <Rv
        type="fade"
        aria-hidden
        // Solid white panel with a soft shadow (always fully drawn; fades up rather than wiping, so it
        // can never be left partly clipped).
        className={`absolute bottom-0 top-[110px] hidden bg-white shadow-[0_20px_60px_-24px_rgba(31,42,55,0.18)] md:block ${
          even ? "left-[25%] right-[calc(50%-50vw)]" : "left-[calc(50%-50vw)] right-[16.6667%]"
        }`}
      />
      <div className="relative z-10 grid items-start gap-10 md:grid-cols-12 md:gap-0">
        <div className={`pt-16 md:pt-0 ${even ? "md:order-2 md:col-span-3 md:col-start-10" : "md:col-span-3 md:col-start-2"}`}>
          <Phone label={s.screen} n={i + 1} img={s.img} />
        </div>
        <div
          className={`rounded-[20px] bg-white px-5 py-10 md:rounded-none md:bg-transparent md:pb-24 md:pt-[200px] ${
            even ? "md:order-1 md:col-span-6 md:col-start-4 md:px-14" : "md:col-span-6 md:col-start-5 md:px-14"
          }`}
        >
          <Copy s={s} />
        </div>
      </div>
    </div>
  );
}

export default function HowToUse() {
  return (
    <section className="overflow-x-clip bg-white pb-32">
      {/* Photo banner with the heading overlapping its bottom edge (like GO) */}
      <div className="relative">
        <Rv type="wipe" dir="left" className="h-[320px] md:h-[420px]">
          {/* Hero banner: the home hero's flowing WebGL mesh gradient (same palette and motion) */}
          <div className="relative h-full w-full">
            <MeshGradient shape={1} className="pointer-events-none absolute inset-0 h-full w-full" />
          </div>
        </Rv>
        <div className="mx-auto max-w-[1280px] px-3">
          <div className="relative z-10 -mt-[60px] md:-mt-[92px] md:ml-[30%]">
            <SectionHeading as="h1" size="go" eyebrow="Somaの使い方" title="HOW TO USE" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-3">
        {STEPS.map((s, i) => (
          <Step key={s.title} s={s} i={i} />
        ))}
      </div>
    </section>
  );
}
