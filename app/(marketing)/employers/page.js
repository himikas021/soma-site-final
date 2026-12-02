import Link from "next/link";
import Hero from "@/components/Hero";
import GetInTouch from "@/components/GetInTouch";
import SectionHeading from "@/components/SectionHeading";
import { BTN_PRIMARY, BTN_OUTLINE, BtnDot } from "@/components/buttons";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "企業・人事ご担当者さまへ",
  description: "従業員のこころに、よりよいケアを届けよう。Somaは、アプリとウェルカムキットで、はたらく一人ひとりに毎日3分の余白を届けます。",
  path: "/employers",
});

// Employers page (modelled on Hinge Health's "For employers" page), written from the brand notes:
// B2B mental well-being for companies; presenteeism -> productivity -> avoided cost; app + welcome
// kit; micro-movements, not workouts; inclusive; points without competition; company rollout gives
// "permission to rest"; better teamwork, morale, focus, less burnout; HR dashboard with team names
// only, plus money saved. Layout follows the site grid: cards 12px inside the frame, text 52px.

const BENEFITS = [
  {
    t: "チームの士気を、内側から。",
    d: "従業員は、感情をもった一人の人間です。会社がこころに寄り添う姿勢を示すことで、「大切にされている」という実感が生まれ、チームの士気が高まります。",
  },
  {
    t: "集中できる毎日へ。",
    d: "こまめにからだとこころをととのえることで、燃え尽きを防ぎ、目の前の仕事に集中しやすい状態をつくります。",
  },
  {
    t: "落ち着いて向き合えるチームに。",
    d: "意見がぶつかる場面でも、冷静さを保てる人が増えることで、対話が生まれ、チームワークが育ちます。",
  },
  {
    t: "休むことに、安心を。",
    d: "会社が公式に導入するからこそ、従業員は後ろめたさを感じることなく、ケアの時間をとることができます。",
  },
];

const STEPS = [
  {
    n: "01",
    t: "導入・ウェルカムキットのお届け",
    img: { src: "/img/about-i2port.webp", alt: "ウェルカムキットを開けて、スマホのアプリを使う人のイラスト" },
    d: "ご契約後、従業員の皆さまに感情別トークン入りのウェルカムキットをお届けします。面倒な初期設定はありません。",
  },
  {
    n: "02",
    t: "毎日3分、トークンをかざすだけ",
    img: { src: "/img/employers-step2.webp", alt: "トークンをスマホにかざす人と、Somaのマスコットのイラスト" },
    zoom: 1.12, // the art has wide white margins; zoom in so the people read larger
    d: "その日の気分に合ったトークンをスマホにかざすと、音楽とマイクロムーブメントのセッションがはじまります。体力や経験は問いません。",
  },
  {
    n: "03",
    t: "ダッシュボードで、組織の回復を確認",
    img: { src: "/img/about-i4port.webp", alt: "人事担当者がダッシュボードでチームの状態を確認するイラスト" },
    d: "人事ご担当者さまは、チームごとの状態の推移と、防ぐことができたプレゼンティーズム損失の金額を確認できます。",
  },
];

export default function Employers() {
  return (
    <>
      <Hero
        eyebrow="企業・人事ご担当者さまへ"
        lines={["従業員のこころに、", "よりよいケアを届けよう。"]}
        sub="アプリとウェルカムキットで、はたらく一人ひとりに毎日3分の余白を。"
      >
        <div className="flex flex-wrap gap-4">
          <Link href="/demo" className={`inline-flex h-14 px-8 text-[17px] ${BTN_PRIMARY}`}><BtnDot />法人向けデモを依頼</Link>
        </div>
      </Hero>

      {/* Intro: text + image (Hinge's hero split, as the first section under our shared hero) */}
      <section className="mx-auto max-w-[1280px] px-3 pt-24">
        <div className="grid items-center gap-10 rounded-[24px] bg-white px-5 py-12 shadow-soft ring-1 ring-slate-900/[0.05] md:grid-cols-2 md:gap-14 md:px-10 md:py-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-soma-mist px-4 py-2 text-[13px] font-semibold tracking-[0.06em] text-slate-700 ring-1 ring-slate-900/[0.06]">
              <span aria-hidden className="h-2 w-2 rounded-full bg-[#1ECDCA]" />
              法定外福利厚生費として導入可能
            </p>
            <h2 className="mt-6 text-[26px] font-semibold leading-[1.6] tracking-[0.08em] text-slate-900 md:text-[34px]">
              こころの健康は、
              <br />
              会社の力になる。
            </h2>
            <div className="mt-6 space-y-4 text-[15px] leading-[2.1] tracking-[0.06em] text-slate-600 md:text-[16px]">
              <p>
                出社していても、こころやからだの不調で本来の力を発揮できない状態、プレゼンティーズム。目に見えにくいこの損失は、気づかないうちに組織の生産性を下げ、間接的なコストとして積み重なっていきます。
              </p>
              <p>
                Somaは、従業員のこころの健康を支えることで生産性の向上につなげ、見えない損失を未然に防ぐ、企業のためのウェルビーイング・プログラムです。
              </p>
            </div>
          </div>
          <img
            src="/img/employers-team.webp"
            alt="オフィスで前を向いて立つ、はたらく人たちのチーム"
            width={1000}
            height={1250}
            className="aspect-[4/5] w-full rounded-[20px] object-cover ring-1 ring-slate-900/[0.05]"
          />
        </div>
      </section>

      {/* Benefits */}
      <section className="mx-auto max-w-[1280px] px-3 pt-24">
        <SectionHeading eyebrow="導入のメリット" title="BENEFITS" />
        <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2">
          {BENEFITS.map((b, i) => (
            <div key={b.t} className="rounded-[24px] bg-white px-5 py-10 shadow-soft ring-1 ring-slate-900/[0.05] md:px-10 md:py-12">
              <p className="text-[13px] tracking-[0.2em] text-slate-400">0{i + 1}</p>
              <h3 className="mt-3 text-[20px] font-semibold leading-[1.6] tracking-[0.08em] text-slate-900 md:text-[22px]">{b.t}</h3>
              <p className="mt-4 text-[15px] leading-[2.1] tracking-[0.06em] text-slate-600">{b.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-[1280px] px-3 pt-24">
        <SectionHeading eyebrow="導入の流れ" title="HOW IT WORKS" />
        <div className="mt-10 rounded-[24px] bg-white px-5 py-12 shadow-soft ring-1 ring-slate-900/[0.05] md:mt-14 md:px-10 md:py-16">
          <ol className="grid gap-10 md:grid-cols-3 md:gap-10">
            {STEPS.map((s) => (
              <li key={s.n}>
                <div className="overflow-hidden rounded-[20px] ring-1 ring-slate-900/[0.05]">
                  <img
                    src={s.img.src}
                    alt={s.img.alt}
                    width={1300}
                    height={725}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                    style={s.zoom ? { transform: `scale(${s.zoom})` } : undefined}
                  />
                </div>
                <p className="mt-6 bg-gradient-to-r from-soma-teal to-soma-blue bg-clip-text text-[28px] font-light tracking-[0.06em] text-transparent">{s.n}</p>
                <h3 className="mt-2 text-[18px] font-semibold leading-[1.6] tracking-[0.08em] text-slate-900 md:text-[20px]">{s.t}</h3>
                <p className="mt-3 text-[15px] leading-[2.1] tracking-[0.06em] text-slate-600">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Privacy + ROI */}
      <section className="mx-auto max-w-[1280px] px-3 pb-24 pt-24">
        <div className="grid items-center gap-10 rounded-[24px] bg-white px-5 py-12 shadow-soft ring-1 ring-slate-900/[0.05] md:grid-cols-2 md:gap-14 md:px-10 md:py-16">
          <img
            src="/img/employers-privacy.webp"
            alt="オフィスビルの前で前を向く、ビジネスパーソンの二人"
            width={1200}
            height={900}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-[20px] object-cover ring-1 ring-slate-900/[0.05]"
          />
          <div>
            <p className="text-[13px] tracking-[0.2em] text-slate-400">PRIVACY &amp; ROI</p>
            <h2 className="mt-4 text-[26px] font-semibold leading-[1.6] tracking-[0.08em] text-slate-900 md:text-[30px]">
              個人を守りながら、
              <br />
              投資の効果を見える化。
            </h2>
            <ul className="mt-6 space-y-4 text-[15px] leading-[2.1] tracking-[0.06em] text-slate-600">
              <li className="flex gap-3">
                <span aria-hidden className="mt-[13px] h-1.5 w-1.5 flex-none rounded-full bg-[#1ECDCA]" />
                ダッシュボードに表示されるのはチーム名のみ。従業員の氏名は一切表示されません。
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-[13px] h-1.5 w-1.5 flex-none rounded-full bg-[#1ECDCA]" />
                チームごとのこころの状態の推移を、ひと目で把握できます。
              </li>
              <li className="flex gap-3">
                <span aria-hidden className="mt-[13px] h-1.5 w-1.5 flex-none rounded-full bg-[#1ECDCA]" />
                防ぐことができたプレゼンティーズム損失を金額で可視化。健康経営の報告にもご活用いただけます。
              </li>
            </ul>
            <Link href="/demo" className={`mt-10 inline-flex h-14 px-8 text-[16px] ${BTN_PRIMARY}`}><BtnDot />法人向けデモを依頼</Link>
          </div>
        </div>
      </section>

      {/* Get in touch: the two hands meet as you scroll */}
      <GetInTouch />
    </>
  );
}
