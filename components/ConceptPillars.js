import Rv, { Chars } from "./Rv";

// Concept page "CONCEPT" block. Layout follows PayPay's design-philosophy section (centred large
// title, short accent rule, centred intro) with Upwork-style cards (icon top-left, title, short
// rule, body). Content and icons from the Soma concept slide (心・成長・植物), in the Soma palette.
// Motion: title letters rise, the rule draws in, intro fades up, cards rise in a stagger; each
// icon animates once when it loads into view (heart beats, chart grows, plant sprouts). No hover motion.


// Icons: the user's own artwork (Desktop/SVG/hport.svg, dport.svg, pport.svg), inlined so they
// stay crisp and can animate. Original colour #10bdd4, viewBox 0 0 213.43 204.01.
const ICON_FILL = "#10bdd4";
const VB = "0 0 213.43 204.01";

function HeartIcon() {
  return (
    <svg viewBox={VB} className="ico-heart h-20 w-20" aria-hidden>
      <path fill={ICON_FILL} d="M186.84,75.05c0,52.97-78.54,95.84-81.89,97.61-.88.48-1.86.72-2.86.72s-1.99-.24-2.87-.72c-3.35-1.77-81.89-44.64-81.89-97.61.02-12.44,4.96-24.37,13.76-33.16,8.8-8.8,20.72-13.75,33.16-13.76,15.63,0,29.31,6.72,37.84,18.08,8.52-11.36,22.21-18.08,37.83-18.08,12.44.01,24.37,4.96,33.16,13.76C181.88,50.68,186.82,62.61,186.84,75.05Z" />
    </svg>
  );
}

// The chart artwork is one path; three clipped copies (one per bar) plus the baseline let the bars
// grow one after another in ascending order. Clip x-ranges follow the bar gaps in dport.svg;
// bars scale from the baseline (y=151.26 in the icon's own units).
const BARS = [
  { id: "cp-b1", x: 0, w: 66 },
  { id: "cp-b2", x: 66, w: 50 },
  { id: "cp-b3", x: 116, w: 98 },
];
const CHART = "M179.75,157.58c0,1.68-.66,3.29-1.85,4.47-1.18,1.19-2.79,1.86-4.47,1.86H21.69c-1.68,0-3.28-.67-4.47-1.86-1.19-1.18-1.85-2.79-1.85-4.47s.66-3.28,1.85-4.47c1.19-1.18,2.79-1.85,4.47-1.85h6.32v-50.58c0-1.68.67-3.28,1.86-4.47,1.18-1.19,2.79-1.85,4.47-1.85h18.96c1.68,0,3.29.66,4.47,1.85,1.19,1.19,1.86,2.79,1.86,4.47v50.58h12.64V62.75c0-1.68.67-3.29,1.85-4.47,1.19-1.19,2.8-1.86,4.47-1.86h25.29c1.68,0,3.29.67,4.47,1.86,1.19,1.18,1.86,2.79,1.86,4.47v88.51h12.64V24.81c0-1.68.67-3.28,1.85-4.47,1.19-1.19,2.8-1.85,4.47-1.85h31.62c1.67,0,3.28.66,4.47,1.85,1.18,1.19,1.85,2.79,1.85,4.47v126.45h6.32c1.68,0,3.29.67,4.47,1.85C179.09,154.3,179.75,155.91,179.75,157.58Z";

function GrowthIcon() {
  return (
    <svg viewBox={VB} className="ico-bars h-20 w-20" aria-hidden>
      <defs>
        {BARS.map((b) => (
          <clipPath key={b.id} id={b.id}>
            <rect x={b.x} y="0" width={b.w} height="151.6" />
          </clipPath>
        ))}
        <clipPath id="cp-base">
          <rect x="0" y="151.2" width="214" height="60" />
        </clipPath>
      </defs>
      <g className="base" clipPath="url(#cp-base)">
        <path fill={ICON_FILL} d={CHART} />
      </g>
      {BARS.map((b, i) => (
        <g key={b.id} className="bar" clipPath={`url(#${b.id})`} style={{ "--b": i }}>
          <path fill={ICON_FILL} d={CHART} />
        </g>
      ))}
    </svg>
  );
}

function SproutIcon() {
  return (
    <svg viewBox={VB} className="ico-sprout h-20 w-20" aria-hidden>
      <path className="plant" fill={ICON_FILL} d="M173.92,134.54c-6.8,4.13-14.6,6.3-22.56,6.28-6.66-.06-13.25-1.42-19.38-4.01-4.73,6.67-7.26,14.66-7.24,22.84v20.9c0,.77-.16,1.54-.47,2.25-.31.72-.76,1.36-1.32,1.89-.57.53-1.24.94-1.97,1.21-.74.26-1.51.37-2.29.31-1.46-.12-2.81-.8-3.79-1.88-.98-1.08-1.52-2.5-1.5-3.96v-8.82l-27.37-27.36c-4.06,1.52-8.37,2.31-12.71,2.34-5.98.02-11.84-1.62-16.95-4.72-15.44-9.38-23.75-30.97-22.14-57.78.08-1.39.67-2.69,1.65-3.68.98-.98,2.29-1.57,3.68-1.65,26.8-1.58,48.39,6.71,57.75,22.15,3.67,6.05,5.28,13.13,4.57,20.18-.05.54-.25,1.06-.58,1.5-.34.43-.79.76-1.31.94-.51.18-1.07.21-1.6.08-.53-.13-1.02-.41-1.4-.8l-13.6-14.25c-1.07-1.01-2.5-1.57-3.98-1.55-1.47.02-2.89.61-3.93,1.66s-1.64,2.45-1.66,3.93c-.02,1.48.54,2.91,1.56,3.98l38.17,39.15c.05-.56.1-1.11.15-1.65,1.24-10.51,5.88-20.33,13.21-27.96l35.85-37.88c1.06-1.07,1.66-2.51,1.66-4.01,0-1.51-.6-2.95-1.66-4.01-1.06-1.07-2.5-1.66-4.01-1.66-1.5,0-2.94.59-4.01,1.65l-34.72,36.72c-.34.37-.78.64-1.27.78-.49.14-1,.15-1.49.02-.49-.12-.94-.38-1.3-.74-.36-.35-.61-.8-.74-1.29-3.36-12.39-1.88-24.71,4.53-35.3,12.66-20.89,42.11-32.07,78.78-29.92,1.39.08,2.7.67,3.68,1.65.98.99,1.57,2.29,1.65,3.68C205.99,92.43,194.81,121.88,173.92,134.54Z" />
    </svg>
  );
}

const PILLARS = [
  {
    icon: <HeartIcon />,
    title: "心",
    en: "Heart",
    body: "心は、常に変わりつづける、つかめない、言葉にできないもの。Somaは、そのやわらかさをブランドのイメージを通して伝えていきます。",
  },
  {
    icon: <GrowthIcon />,
    title: "成長",
    en: "Growth",
    body: "勝利を迎えるまでの「人の成長」を支えるサービスです。いつでも頼れるパートナーとして、あなたをずっとサポートしつづけます。",
  },
  {
    icon: <SproutIcon />,
    title: "植物",
    en: "Roots",
    body: "根を強く張った植物は、たくましい。嵐が来ても、簡単に倒れることはありません。Somaは、しなやかで折れない心を育てます。",
  },
];

export default function ConceptPillars() {
  return (
    <section className="relative z-10 mx-auto max-w-[1280px] px-3 pb-8 pt-24 md:pt-40">
      {/* relative z-10: paints above the concept hero's diamond, which dips into this section */}
      {/* PayPay-style centred heading */}
      <div className="text-center">
        <Rv as="p" type="fade" className="text-[14px] font-semibold tracking-[0.2em] text-slate-500 md:text-[15px]">
          Somaのコンセプト
        </Rv>
        <h2 aria-label="CONCEPT" className="mt-4 text-[40px] font-bold leading-none tracking-[0.06em] text-slate-900 md:text-[64px]">
          <Rv as="span" type="chars" delay={0.1}>
            <Chars text="CONCEPT" />
          </Rv>
        </h2>
        <Rv type="line" delay={0.5} aria-hidden className="mx-auto mt-8 h-[3px] w-[72px] rounded-full bg-gradient-to-r from-[#1ECDCA] to-soma-blue !origin-center" />
        <Rv as="p" type="fade" delay={0.6} className="mx-auto mt-8 max-w-[640px] px-5 text-[15px] leading-[2] tracking-[0.08em] text-slate-600 md:text-[16px]">
          Somaは、ソマティック・セラピー（身体心理療法）を通じて、企業の従業員のメンタルヘルス向上を支援するB2Bサービスです。
        </Rv>
      </div>

      {/* Upwork-style cards */}
      <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-3">
        {PILLARS.map((p, i) => (
          <Rv key={p.title} type="fade" delay={0.15 * i} className="h-full">
            <article className="concept-card group flex h-full flex-col items-center rounded-[24px] bg-white px-5 py-10 text-center shadow-soft ring-1 ring-slate-900/[0.05] md:px-10 md:py-12">
              {p.icon}
              {/* Title centred, English label centred below it */}
              <h3 className="mt-8 text-[26px] font-bold tracking-[0.1em] text-slate-900">{p.title}</h3>
              <p className="mt-1 text-[13px] font-semibold tracking-[0.16em] text-soma-blue">{p.en}</p>
              <span aria-hidden className="mt-5 block h-[2px] w-12 rounded-full bg-[#1ECDCA]" />
              <p className="mt-6 text-[15px] leading-[2] tracking-[0.06em] text-slate-600">{p.body}</p>
            </article>
          </Rv>
        ))}
      </div>
    </section>
  );
}
