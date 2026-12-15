import Image from "next/image";
import Rv, { Lines } from "./Rv";
import SectionHeading from "./SectionHeading";
import Placeholder from "./Placeholder";

// Home "ABOUT SOMA", laid out like GO's about block (go.goinc.jp): offset tinted panels that
// alternate right / left, images straddling the panel edges, text sitting inside the panels, and
// the big heading overlapping the first panel's left edge. Motion follows GO: the rule draws in,
// heading letters rise, panels and images wipe open (images settle from a slight zoom), and the
// copy fades up line by line.
//
// Alignment (site rule): images start on the card edge (12px inside the frame); the heading and
// left-hand copy sit on the 52px text column. Copy is written as paragraphs that wrap naturally
// across a wide column (each paragraph fades up in turn). Mobile stacks image -> text, with the text on a
// tinted card instead of the floating panels.
//
// Copy (brand notes): B2B mental well-being; presenteeism -> productivity -> avoided cost;
// app + welcome kit; micro-movements, not workouts; inclusive; points without competition;
// company rollout = permission to rest; HR dashboard with team names only + money saved;
// Soma stays beside you on the journey before the breakthrough.
const ROWS = [
  {
    title: "はたらく人の心に、\nやさしい余白を。",
    en: "Care for the people behind your business.",
    lines: [
      "Somaは、企業が従業員に届ける、こころのウェルビーイング・アプリです。",
      "大きな成果の陰には、誰にも見えない日々の積み重ねと、言葉にならない気持ちがあります。Somaが寄り添うのは、そのブレイクスルーに至るまでの道のりです。",
      "つまずいた日もそっと支え、また前を向けるように。はたらく一人ひとりの「その途中」に、いつもそばにいます。",
    ],
    img: "チームの日常（写真）",
    photo: { src: "/img/about-i1port.webp", alt: "マグカップを手に、デスクでほっとひと息つく人のイラスト" },
  },
  {
    title: "アプリとウェルカムキットで、\n毎日3分のケアを。",
    en: "Micro-movements, not workouts.",
    lines: [
      "Somaの中心は、音楽とマイクロムーブメントで自律神経をととのえるアプリです。ウェルカムキットの感情別トークンをスマホにかざすだけで、3分間のセッションがはじまります。",
      "きついトレーニングも、体力への自信も必要ありません。年齢や体格、その日の体調にかかわらず、誰もが無理なく続けられるケアです。",
      "ポイントは、誰かと競うためではなく、自分をいたわった時間を、やさしく積み重ねていくために。",
    ],
    img: "アプリとウェルカムキット（写真）",
    photo: { src: "/img/about-i2port.webp", alt: "ウェルカムキットを開けて、スマホのアプリを使う人のイラスト" },
    badge: true,
  },
  {
    title: "休むことに、\n会社からの「どうぞ」を。",
    en: "Permission to pause.",
    lines: [
      "日中に手を止めて休むことに、まだ後ろめたさを感じてしまう職場は少なくありません。Somaは会社が公式に導入するプログラムだから、従業員は「休んでいい」という安心感をもって、ケアの時間をとることができます。",
      "落ち着いて向き合えるチーム、燃え尽きを防ぎ集中できる毎日、そして高いモチベーション。社員を大切にする姿勢は、そのまま、はたらきやすい職場づくりにつながります。",
    ],
    img: "オフィスでひと息つく様子（写真）",
    photo: { src: "/img/about-i3port.webp", alt: "ソファでくつろぐ社員に、同僚が笑顔で手を振るイラスト" },
  },
  {
    title: "個人を守りながら、\n組織の回復を見える化。",
    en: "Insights for HR. Privacy for everyone.",
    lines: [
      "人事ご担当者さま向けのダッシュボードでは、チームごとのこころの状態の推移を、ひと目で確認できます。",
      "表示されるのはチーム名のみ。従業員の氏名は一切表示されないため、プライバシーを守りながら、安心してご活用いただけます。",
      "さらに、防ぐことができたプレゼンティーズム損失を金額で可視化。こころへの投資が、組織の力として確かに返ってくることを実感いただけます。",
    ],
    img: "人事ダッシュボード（画面）",
    photo: { src: "/img/about-i4port.webp", alt: "人事担当者がダッシュボードでチームの状態を確認するイラスト" },
  },
];

const PANEL = "bg-[#EEF6F8]";

// Copy inside a panel. Sizes/spacing measured from GO's about block: title 20px bold / 0.1em,
// 32px to the body, body 15px / line-height 1.75 / 0.1em.
function Copy({ r }) {
  return (
    <div className={`rounded-[20px] ${PANEL} px-5 py-8 md:rounded-none md:bg-transparent md:p-0`}>
      <Rv as="h3" type="fade" className="whitespace-pre-line text-[18px] font-bold leading-[1.6] tracking-[0.1em] text-[#164246] md:text-[20px]">
        {r.title}
      </Rv>
      <Rv as="p" type="fade" delay={0.08} className="mt-2 text-[14px] font-bold tracking-[0.1em] text-soma-blue">
        {r.en}
      </Rv>
      <Rv as="p" type="lines" delay={0.15} className="mt-6 text-[14px] leading-[1.75] tracking-[0.1em] text-slate-600 md:mt-8 md:text-[15px] [&_.ln+.ln]:mt-4">
        <Lines lines={r.lines} />
      </Rv>
    </div>
  );
}

function Photo({ r, dir }) {
  return (
    <Rv type="wipe" dir={dir} className="relative overflow-hidden rounded-[20px]">
      <div className="rv-zoom">
        {r.photo ? (
          // Illustrations are cropped to their artwork (no white margin) at 2400px, so they fill the
          // rounded frame edge to edge; served at high quality for retina screens.
          <div className="relative aspect-[16/9] overflow-hidden rounded-[20px]">
            <Image
              src={r.photo.src}
              alt={r.photo.alt}
              fill
              quality={92}
              sizes="(min-width: 1180px) 560px, (min-width: 768px) 48vw, 100vw"
              className="rounded-[20px] object-cover"
            />
          </div>
        ) : (
          <Placeholder label={r.img} />
        )}
      </div>
    </Rv>
  );
}

// App × welcome-kit badge (plays the role of GO's "JapanTaxi × MOV" card).
function Badge() {
  return (
    <Rv type="fade" delay={0.2} className="flex h-[120px] items-center justify-center gap-6 rounded-[20px] bg-white px-8 shadow-soft ring-1 ring-slate-900/[0.05] md:h-[128px]">
      <div className="flex flex-col items-center gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/soma-blob.svg" alt="" className="h-10 w-auto" />
        <span className="text-[12px] font-bold tracking-[0.12em] text-slate-700">アプリ</span>
      </div>
      <span aria-hidden className="text-[18px] text-slate-400">×</span>
      <div className="flex flex-col items-center gap-2">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#407FEB" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="3" y="8" width="18" height="13" rx="2" />
          <path d="M3 12h18M12 8v13" />
          <path d="M12 8c-1.5-3-5-3.5-5-1.2C7 8 12 8 12 8s5 0 5-1.2C17 4.5 13.5 5 12 8Z" />
        </svg>
        <span className="text-[12px] font-bold tracking-[0.12em] text-slate-700">ウェルカムキット</span>
      </div>
    </Rv>
  );
}

// Text margins inside the panels (measured from GO): 56px from the panel's left edge, 70px from
// its right edge, ~70px above the title, 72px below the last line. Images are positioned
// absolutely on desktop, so rows reserve their height with container-query units (cqw).

// Pattern A: panel on the right (also behind the heading for the first row); image left, straddling
// the panel's left edge; copy 56px after the image and 70px before the panel's right edge.
function RowA({ r, first, children }) {
  return (
    <div className="relative">
      <Rv type="wipe" dir="right" aria-hidden maskClassName={PANEL} className="absolute bottom-0 left-[36%] right-[3%] top-0 hidden md:block" />
      <div className="relative">
        {children}
        <div className={`relative md:min-h-[calc(24.75cqw+142px)] ${first ? "mt-10 md:mt-6" : ""}`}>
          <div className="md:absolute md:left-0 md:top-[70px] md:w-[44%]">
            <Photo r={r} dir="left" />
          </div>
          <div className="mt-6 md:mb-0 md:ml-[calc(44%+56px)] md:mr-[calc(3%+70px)] md:mt-0 md:pb-[72px] md:pt-[70px]">
            <Copy r={r} />
          </div>
        </div>
      </div>
    </div>
  );
}

// Pattern B: panel on the left; image right (pulled up to overlap the previous panel); optional
// white badge straddling the panel's top edge; copy 56px / 70px inside the panel's left / right edges.
function RowB({ r }) {
  const top = r.badge ? 110 : 220; // panel top
  return (
    <div className={`relative mt-16 md:min-h-[calc(23.6cqw+192px)] ${r.badge ? "md:-mt-[110px]" : "md:mt-6"}`}>
      {/* Badge row: pulled up by its panel's top offset (110px) so this panel starts exactly where
          the previous row's panel ends; the two text panels touch. */}
      <Rv type="wipe" dir="left" aria-hidden maskClassName={PANEL} className="absolute bottom-0 left-[3%] right-[42%] hidden md:block" style={{ top }} />
      {/* Badge row: the image drops down to overlap the panel's top-right edge (stopping just
          short of the copy column, which ends 70px inside the panel). */}
      <div className={`relative z-10 md:absolute md:w-[42%] ${r.badge ? "md:right-[4%] md:top-[var(--img-top)]" : "md:right-[8%] md:top-[120px]"}`} style={r.badge ? { "--img-top": `${top + 110}px` } : undefined}>
        <Photo r={r} dir="right" />
      </div>
      {r.badge && (
        <div className="mt-6 md:absolute md:left-[3%] md:mt-0 md:w-[30%]" style={{ top: top - 64 }}>
          <Badge />
        </div>
      )}
      <div
        className={`relative mt-6 md:mb-0 md:ml-[calc(3%+56px)] md:mr-[calc(42%+70px)] md:mt-0 md:pb-[72px] ${r.badge ? "md:pt-[242px]" : "md:pt-[290px]"}`}
      >
        <Copy r={r} />
      </div>
    </div>
  );
}

export default function AboutSoma() {
  return (
    <div className="relative [container-type:inline-size]">
      <RowA r={ROWS[0]} first>
        <div className="relative pt-10 md:pt-16">
          <SectionHeading eyebrow="Somaについて" title="ABOUT" accent="SOMA" />
        </div>
      </RowA>
      <RowB r={ROWS[1]} />
      <div className="mt-16 md:mt-0">
        <RowA r={ROWS[2]} />
      </div>
      <RowB r={ROWS[3]} />
    </div>
  );
}
