import Link from "next/link";
import Hero from "@/components/Hero";
import Bento from "@/components/Bento";
import StoryBand from "@/components/StoryBand";
import PricingStrip from "@/components/PricingStrip";
import BuildBand from "@/components/BuildBand";

export default function Home() {
  return (
    <>
      <Hero
        large
        eyebrow="暖かく、折れない心へ。"
        lines={["働く人と組織の", "しなやかな成長を支える", "ソマティック・ケアプログラム。"]}
        sub="音楽とマイクロムーブメントで、自律神経に自然な余白を。"
      >
        <div className="flex flex-wrap gap-4">
          <Link href="/demo" className="rounded-md bg-soma-blue px-8 py-4 text-[17px] font-semibold text-white transition hover:brightness-110">デモを依頼 ›</Link>
          <Link href="/pricing" className="rounded-md bg-white px-8 py-4 text-[17px] font-semibold text-soma-blue ring-1 ring-slate-900/10 transition hover:bg-slate-50">料金体系を見る</Link>
        </div>
      </Hero>

      <section className="mx-auto max-w-[1180px] px-6 py-16 md:px-16">
        <Bento />
      </section>

      <StoryBand />
      <PricingStrip />
      <BuildBand />
    </>
  );
}
