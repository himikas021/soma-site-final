import Link from "next/link";
import Hero from "@/components/Hero";
import Bento from "@/components/Bento";
import StoryBand from "@/components/StoryBand";
import PricingStrip from "@/components/PricingStrip";
import BuildBand from "@/components/BuildBand";
import AboutSoma from "@/components/AboutSoma";
import Rv from "@/components/Rv";
import SectionHeading from "@/components/SectionHeading";
import { BTN_PRIMARY, BTN_OUTLINE, BtnDot } from "@/components/buttons";

export default function Home() {
  return (
    <>
      <Hero
        large
        eyebrow="あたたかく、折れないココロへ。"
        lines={["Somaは、社員の心身をケアし", "成長を支える、企業向けの", "ソマティック・ケアプログラム。"]}
        sub="音楽とマイクロムーブメントで、自律神経に自然な余白を。"
      >
        <div className="flex flex-wrap gap-4">
          {/* Same looks as the navbar buttons (components/buttons.js), hero-sized. */}
          <Link href="/demo" className={`inline-flex h-14 px-8 text-[17px] ${BTN_PRIMARY}`}><BtnDot />デモを依頼</Link>
          <Link href="/concept" className={`inline-flex h-14 bg-white/80 px-8 text-[17px] backdrop-blur ${BTN_OUTLINE}`}>ソマティック・ケアとは？</Link>
        </div>
      </Hero>

      {/* ABOUT SOMA on a white band (like GO) */}
      <section id="about" className="scroll-mt-24 bg-soma-mist">
        <div className="mx-auto max-w-[1180px] px-3 pb-24 pt-20 md:pb-32 md:pt-32">
          <AboutSoma />
        </div>
      </section>

      <section id="features" className="mx-auto max-w-[1180px] scroll-mt-24 px-3 py-24">
        <SectionHeading eyebrow="Somaの機能" title="FEATURES" className="mb-10 md:mb-14" />
        <Rv type="fade">
          <Bento />
        </Rv>
      </section>

      <StoryBand />
      <PricingStrip />
      <BuildBand />
    </>
  );
}
