import Hero from "@/components/Hero";
import CtaBand from "@/components/CtaBand";
import { CheckInChat } from "@/components/Mockups";

export const metadata = { title: "コンセプト | Soma" };

export default function Concept() {
  return (
    <>
      <Hero eyebrow="コンセプト" lines={["見えない疲労がもたらす、", "企業の損失"]} />

      <section className="mx-auto max-w-[1180px] px-6 py-24 md:px-16">
        <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <div className="rounded-[24px] bg-white p-10 shadow-soft md:p-14">
            <p className="text-[13px] tracking-[0.2em] text-slate-400">PRESENTEEISM</p>
            <p className="mt-6 bg-gradient-to-r from-soma-teal to-soma-blue bg-clip-text text-[44px] font-light tracking-wide text-transparent md:text-[64px]">
              年間 約50〜70万円
            </p>
            <p className="mt-2 text-[14px] text-slate-500">従業員1人あたりの経済的損失</p>
            <p className="mt-10 text-[16px] leading-[2.1] text-slate-600">
              プレゼンティーズム（健康問題による生産性低下）による経済的損失は、従業員1人あたり年間約50〜70万円に上ります（東京大学SPQ調査・永田智久氏の研究に基づく）。Somaは、この見えない損失を防ぎます。
            </p>
          </div>
          <div className="relative overflow-hidden rounded-[24px] bg-white p-10 shadow-soft">
            <div className="tile-bg tile-dots absolute inset-0" aria-hidden />
            <h2 className="relative text-[24px] leading-[1.6] tracking-[0.06em] text-slate-900">評価されない、<br />急かされない時間。</h2>
            <div className="relative mt-10 flex justify-center"><CheckInChat /></div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
