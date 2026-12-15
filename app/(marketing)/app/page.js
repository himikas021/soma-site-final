import Rv, { RvHeading } from "@/components/Rv";
import SectionHeading from "@/components/SectionHeading";
import StoreBadges from "@/components/StoreBadges";
import AppHeroPhone from "@/components/AppHeroPhone";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "アプリ",
  description: "Somaアプリ。音楽とマイクロムーブメントで、1日5分、からだの声を聴くソマティック・ケア。iOS・Androidに対応、社員の方は無料でご利用いただけます。",
  path: "/app",
});

// The Soma app page (main product). Hero after bearable.app (chips, big headline, store badges, a
// tilted phone); feature block and screens row after muute.jp (centred illustration with sparkles,
// icon cards, phones on soft half-circles). Illustrations/screenshots are placeholders for now.

const CHIPS = ["iOS・Android", "社員は無料", "1日5分から"];





export default function AppPage() {
  return (
    <div className="overflow-hidden bg-white">
      {/* 1. Hero (bearable.app) */}
      <section className="relative pt-[88px]">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_85%_40%,#E3F7F5_0%,rgba(227,247,245,0)_70%),radial-gradient(40%_50%_at_10%_90%,#FCFFE0_0%,rgba(252,255,224,0)_70%)]" />
        <div className="relative mx-auto grid min-h-[min(calc(100svh-88px),820px)] max-w-[1280px] items-center gap-6 px-3 pb-16 lg:grid-cols-[1.05fr_1fr]">
          <div className="pt-10 lg:pt-0">
            <SectionHeading eyebrow="Somaアプリ" title="SOMA APP" as="p" />
            <div className="px-5 md:px-10 lg:px-5">
            <Rv type="fade" className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] font-semibold tracking-[0.06em] text-[#164246]">
              {CHIPS.map((c, i) => (
                <span key={c} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden className="text-[#6b7f99]">·</span>}
                  <span>{c}</span>
                </span>
              ))}
            </Rv>
            <RvHeading
              as="h1"
              text={"からだの声を、\n毎日5分で|聴く。"}
              delay={0.15}
              className="mt-6 text-[26px] font-semibold leading-[1.6] tracking-[0.08em] text-[#164246] md:text-[34px]"
            />
            <Rv as="p" type="fade" delay={0.3} className="mt-5 max-w-[520px] text-[15px] leading-[2] tracking-[0.06em] text-slate-600 md:text-[16px]">
              音楽とマイクロムーブメントで、自律神経に自然な余白を。こわばりに気づいて、ほどいて、記録する。はたらく人のためのソマティック・ケアアプリです。
            </Rv>
            <Rv type="fade" delay={0.4} className="mt-9">
              <StoreBadges />
              <p className="mt-4 text-[12px] tracking-[0.06em] text-slate-500">※ご利用には勤務先からの招待が必要です。</p>
            </Rv>
            </div>
          </div>
          <Rv type="fade" delay={0.2}>
            <AppHeroPhone />
          </Rv>
        </div>
      </section>
    </div>
  );
}
