import Image from "next/image";
import Link from "next/link";
import hero from "@/public/img/evidence-hero.webp";
import SectionHeading from "./SectionHeading";

// Hero of the 研究 page: split-screen editorial layout (modelled on daico.co.jp's top block).
//  - Left: photo card (public/img/evidence-hero.jpg, resized from the original stock photo) with the
//    mascot (public/img/mascot-work.svg) in a notch cut into its top-left corner, and a vertical pill
//    badge on its lower-right edge linking to the concept page.
//  - Right: left-aligned headline + three paragraphs with generous spacing.
// Above the fold, so it uses the hero's CSS .fade-up entrance rather than scroll reveals.

const PARAS = [
  "プレゼンティーズムによる見えない損失と、日々の小さなストレス。私たちは、言葉だけでなく「身体の感覚」からアプローチするソマティック・セラピーに注目しました。",
  "最新のデジタル技術と、触れるだけで始まるNFC体験を組み合わせ、評価や競争のない、あなただけの回復の時間を設計。",
  "一人ひとりの静かなケアが積み重なり、やがて組織全体のしなやかな活力へとつながっていきます。",
];

export default function EvidenceHero() {
  return (
    <section className="relative overflow-hidden bg-white pt-[88px]">
      <div className="relative mx-auto grid max-w-[1280px] items-center gap-14 px-8 pb-10 pt-16 md:px-[52px] lg:px-8 md:pb-14 md:pt-24 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        {/* Photo card (left on desktop, below the text on mobile), modelled on the clinic hero:
            a rounded photo with a notch cut into its top-left corner, where the mascot sits. The notch
            is page-coloured and its two concave corners are radial-gradient pieces (radius R). */}
        <div className="fade-up order-2 lg:order-1" style={{ animationDelay: "0.3s" }}>
          <div className="relative mx-auto w-full max-w-[620px]">
            {/* Taller crop (user asked for a longer image): square on phones, slightly portrait on desktop.
                The photo is a 1.9:1 panorama with both women in its left half, so the crop keeps to the
                photo's left edge (object-position 0%), which pushes the people as far right as possible so the smiling face sits clear of the mascot notch; the window is dropped. */}
            <div className="relative aspect-square overflow-hidden rounded-[28px] lg:aspect-[1/1.1]">
              <Image
                src={hero}
                alt="ソファで向かい合い、笑顔で話す2人の女性"
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 620px, 100vw"
                className="object-cover object-[0%_50%]"
              />
              {/* Notch + mascot */}
              <div className="absolute left-0 top-0 w-[27%] rounded-br-[28px] bg-white">
                <div className="relative aspect-[1/1.12]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/mascot-work.svg"
                    alt="Somaのキャラクター"
                    className="mascot-bob absolute inset-x-[12%] bottom-[7%] top-[14%] h-[79%] w-[76%] object-contain"
                    draggable={false}
                  />
                  {/* concave corner where the photo's top edge meets the notch */}
                  <span aria-hidden className="absolute left-full top-0 h-7 w-7 bg-[radial-gradient(circle_at_100%_100%,transparent_27.5px,#FFFFFF_28px)]" />
                  {/* concave corner where the photo's left edge meets the notch */}
                  <span aria-hidden className="absolute left-0 top-full h-7 w-7 bg-[radial-gradient(circle_at_100%_100%,transparent_27.5px,#FFFFFF_28px)]" />
                </div>
              </div>
            </div>

            {/* Vertical pill badge on the photo's lower-right edge */}
            <Link
              href="/concept"
              className="group absolute -right-4 bottom-[8%] flex flex-col items-center gap-3 rounded-full bg-white px-2.5 pb-2.5 pt-5 text-[#10bdd4] shadow-[0_10px_30px_-10px_rgba(30,205,202,0.45)] ring-[1.5px] ring-[#1ECDCA] transition-colors duration-300 hover:bg-[#1ECDCA] hover:text-white md:-right-5"
            >
              <span className="text-[14px] font-semibold tracking-[0.14em] [writing-mode:vertical-rl]">ソマティック・ケアとは？</span>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[#1ECDCA] text-white transition-colors duration-300 group-hover:bg-white group-hover:text-[#1ECDCA]">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M4.5 2.5 8 6l-3.5 3.5" />
                </svg>
              </span>
            </Link>
          </div>
        </div>

        {/* Editorial text */}
        <div className="order-1 lg:order-2">
          {/* Same heading style as every section (ABOUT SOMA), as the page h1; text column already padded */}
          <SectionHeading as="h1" eyebrow="リソース｜研究" title="TECHNOLOGY" accent="× THERAPY" nowrap titleClassName="mt-3 text-[30px] leading-[1.2] md:mt-4 md:text-[40px] lg:text-[34px] xl:text-[42px]" className="!px-0" />
          <div className="fade-up mt-6 space-y-7 md:mt-8 md:space-y-8" style={{ animationDelay: "0.25s" }}>
            {PARAS.map((p) => (
              <p key={p} className="text-[15px] leading-[2.2] tracking-[0.08em] text-slate-700 md:text-[16px]">{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
