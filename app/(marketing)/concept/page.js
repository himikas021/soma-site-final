import { RvHeading } from "@/components/Rv";
import ConceptHero from "@/components/ConceptHero";
import { CheckInChat } from "@/components/Mockups";
import PresenteeismBlob from "@/components/PresenteeismBlob";
import ConceptPillars from "@/components/ConceptPillars";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "コンセプト",
  description: "出社していても、こころやからだの不調で本来の力を発揮できない「プレゼンティーズム」。Somaは、はたらく人のこころに寄り添い、この見えない損失を防ぎます。",
  path: "/concept",
});

export default function Concept() {
  return (
    <>
      {/* PayPay-style hero with the animated illustration */}
      <ConceptHero />

      {/* CONCEPT: 心・成長・植物 (PayPay-style heading, Upwork-style cards) */}
      <ConceptPillars />

      <section className="mx-auto max-w-[1280px] px-3 py-24">
        <div className="grid gap-6 lg:grid-cols-[3fr_2fr]">
          <div className="rounded-[24px] bg-white px-5 py-10 shadow-soft md:px-10 md:py-14">
            <p className="text-[13px] tracking-[0.2em] text-slate-400">PRESENTEEISM</p>
            <p className="mt-6 text-[44px] font-light tracking-wide text-[#10bdd4] md:text-[64px]">
              年間 約50〜70万円
            </p>
            <p className="mt-2 text-[14px] text-slate-500">従業員1人あたりの経済的損失</p>
            <p className="mt-10 text-[16px] leading-[2.1] text-slate-600">
              プレゼンティーズム（健康問題による生産性低下）による経済的損失は、従業員1人あたり年間約50〜70万円に上ります（東京大学SPQ調査・永田智久氏の研究に基づく）。Somaは、この見えない損失を防ぎます。
            </p>
          </div>
          <div className="relative overflow-hidden rounded-[24px] bg-white px-5 py-10 shadow-soft md:px-10">
            <div className="tile-bg tile-dots absolute inset-0" aria-hidden />
            <RvHeading as="h2" text={"評価されない、\n急かされない時間。"} className="relative text-[24px] leading-[1.6] tracking-[0.06em] text-slate-900" />
            <div className="relative mt-10 flex justify-center"><CheckInChat /></div>
          </div>
        </div>
      </section>

      {/* Presenteeism stats + soft particle blob, right above the footer */}
      <PresenteeismBlob />
    </>
  );
}
