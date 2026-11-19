import Link from "next/link";
import Hero from "@/components/Hero";

export const metadata = { title: "料金体系 | Soma" };

const PLANS = [
  { t: "Starter", j: "スターター", s: "50名まで", d: "スモールチームの健康経営の第一歩に。", bg: "tile-lines" },
  { t: "Enterprise", j: "エンタープライズ", s: "51名以上", d: "全社導入・ホワイト500取得を目指す企業様へ。", bg: "tile-arc", solid: true },
];

export default function Pricing() {
  return (
    <>
      <Hero
        eyebrow="料金体系"
        lines={["組織の規模に合わせたプラン"]}
        sub="法定外福利厚生費として導入可能。利用実績に応じたPayPayポイント還元に対応。"
      />
      <section className="mx-auto grid max-w-[1180px] gap-6 px-6 py-24 md:grid-cols-2 md:px-16">
        {PLANS.map((p) => (
          <div key={p.t} className="relative overflow-hidden rounded-[24px] bg-white p-10 shadow-soft ring-1 ring-slate-900/[0.05] md:p-14">
            <div className={`tile-bg ${p.bg} absolute inset-0 opacity-70`} aria-hidden />
            <div className="relative">
              <p className="text-[13px] tracking-[0.2em] text-slate-400">{p.t.toUpperCase()}</p>
              <h2 className="mt-3 text-[28px] tracking-[0.06em] text-slate-900">{p.t} ({p.j})</h2>
              <p className="mt-8 bg-gradient-to-r from-soma-teal to-soma-blue bg-clip-text text-[52px] font-light text-transparent">{p.s}</p>
              <p className="mt-6 text-[16px] leading-relaxed text-slate-600">{p.d}</p>
              <Link
                href="/demo"
                className={`mt-12 inline-block rounded-md px-8 py-4 text-[16px] font-semibold transition ${
                  p.solid ? "bg-soma-blue text-white hover:brightness-110" : "bg-white text-soma-blue ring-1 ring-slate-900/10 hover:bg-slate-50"
                }`}
              >
                お問い合わせ ›
              </Link>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
