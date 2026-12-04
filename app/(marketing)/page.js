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
import { pageMeta, SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION } from "@/lib/site";

export const metadata = pageMeta({ path: "/" });

// Structured data for search engines: who publishes the site, and the site itself.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/brand/soma-blob.svg`,
      description: DEFAULT_DESCRIPTION,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: "ja",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <Hero
        large
        eyebrow="あたたかく、折れないココロへ。"
        lines={["Somaは、社員の|心身を|ケアし", "成長を支える、企業向けの", "ソマティック・|ケア|プログラム。"]}
        sub="音楽とマイクロムーブメントで、自律神経に自然な余白を。"
      >
        <div className="flex flex-wrap gap-4">
          {/* Same looks as the navbar buttons (components/buttons.js), hero-sized. */}
          <Link href="/demo" className={`inline-flex h-14 px-8 text-[17px] ${BTN_PRIMARY}`}><BtnDot />デモを依頼</Link>
          <Link href="/concept" className={`inline-flex h-14 bg-white/80 px-8 text-[17px] backdrop-blur ${BTN_OUTLINE}`}>ソマティック・ケアとは？</Link>
        </div>
      </Hero>

      {/* ABOUT SOMA on a white band (like GO) */}
      <section id="about" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-[1280px] px-3 pb-24 pt-20 md:pb-32 md:pt-32">
          <AboutSoma />
        </div>
      </section>

      <section id="features" className="mx-auto max-w-[1280px] scroll-mt-24 px-3 py-24">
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
