import Link from "next/link";
import EvidenceHero from "@/components/EvidenceHero";
import Rv, { RvHeading } from "@/components/Rv";
import Image from "next/image";
import { SUBHEAD } from "@/components/SectionHeading";
import Marquee from "@/components/Marquee";
import TechTherapy from "@/components/TechTherapy";
import Voices from "@/components/Voices";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "研究",
  description:
    "Somaは、プレゼンティーズムに関する研究データと、ソマティック・セラピーの知見に基づいて設計されています。",
  path: "/resources/evidence",
});

// Research page (リソース > 研究, also reachable at /evidence via a redirect).
// Layout: split editorial hero (components/EvidenceHero.js) → endless card marquee of the research referenced (no heading) →
// Somaのテクノロジー (components/TechTherapy.js) → VOICES (components/Voices.js) → numbered sources. Scroll reveals use the site's <Rv>.
//
// TODO before launch: replace SOURCES with full citations (authors, year, title, journal, DOI/URL).
// The figures below are the ones supplied in the brief and have not been checked against the papers.

// Card photos: public/img/research (resized from the originals); x = horizontal focus on the faces.
// research/r05.jpg (city-office meeting) is saved but not used yet.
const RESEARCH = [
  { tag: "DATA", t: "メンタルヘルス不調による経済損失は、年間約7.6兆円", s: "横浜市立大学 ほか", href: "#source-1", img: "r01", x: 50 },
  { tag: "STUDY", t: "肩こり・首の痛みによる生産性損失は、約4兆円", s: "Journal of Occupational and Environmental Medicine", href: "#source-2", img: "r07", x: 55 },
  { tag: "INSIGHT", t: "休業よりも大きい、出社中のパフォーマンス低下", s: "プレゼンティーズムとアブセンティーズム", href: "#source-1", img: "r04", x: 62 },
  { tag: "STUDY", t: "腰痛による生産性損失は、約3.9兆円", s: "Journal of Occupational and Environmental Medicine", href: "#source-2", img: "r03", x: 50 },
  { tag: "METHOD", t: "Somatic Experiencing（SE）の知見を応用", s: "身体感覚からのアプローチ", href: "#source-3", img: "r02", x: 50 },
  { tag: "METHOD", t: "交感神経を鎮め、自律神経のバランスを取り戻す", s: "自律神経へのアプローチ", href: "#technology", img: "r06", x: 55 },
];

const SOURCES = [
  "横浜市立大学などによる、メンタルヘルス不調に起因する経済損失（プレゼンティーズム・アブセンティーズム）の推計。",
  "Journal of Occupational and Environmental Medicine 掲載の、痛みに関連する生産性損失の調査。円換算は1ドル＝約143円で算出。",
  "Somatic Experiencing®：Peter A. Levine 博士が開発した、身体感覚に着目したトラウマ・ストレスへのアプローチ。",
];

function ResearchCard({ tag, t, s, href, img, x }) {
  return (
    <Link
      href={href}
      className="group flex w-[340px] flex-none items-center gap-5 rounded-[20px] bg-white p-4 shadow-soft ring-1 ring-slate-900/[0.05] transition-shadow duration-300 hover:shadow-[0_20px_50px_-10px_rgba(30,205,202,0.25)] md:w-[540px]"
    >
      <div className="relative hidden aspect-[4/3] w-[42%] flex-none overflow-hidden rounded-[20px] md:block">
        <Image src={`/img/research/${img}.webp`} alt="" fill sizes="230px" className="object-cover" style={{ objectPosition: `${x}% 40%` }} />
      </div>
      <div className="min-w-0 py-2 pr-2">
        <span className="inline-block rounded-[6px] px-2.5 py-0.5 text-[12px] font-semibold tracking-[0.14em] text-slate-700 ring-1 ring-slate-300">{tag}</span>
        <p className="mt-3 text-[15px] font-semibold leading-[1.75] tracking-[0.05em] text-slate-900 transition-colors duration-300 group-hover:text-[#10bdd4]">{t}</p>
        <p className="mt-2 text-[12px] leading-[1.6] tracking-[0.04em] text-slate-400">{s}</p>
      </div>
    </Link>
  );
}

export default function Evidence() {
  return (
    <>
      <EvidenceHero />

      {/* Research referenced: endless horizontal scroll (full-bleed) */}
      <section>
        <Rv type="fade" delay={0.1}>
          <Marquee duration={70} className="py-6">
            {RESEARCH.map((r) => <ResearchCard key={r.t} {...r} />)}
          </Marquee>
        </Rv>
      </section>

      {/* Technology × Therapy: leaf gallery + four pillars */}
      <TechTherapy />

      {/* Voices: copy + scrolling image wall (replaced the EVIDENCE data cards) */}
      <Voices />

      {/* Sources */}
      <section className="mx-auto max-w-[1280px] px-3 pb-24 pt-24">
        <Rv type="fade">
          <div className="rounded-[24px] bg-white px-6 py-10 shadow-soft ring-1 ring-slate-900/[0.05] md:px-10 md:py-12">
            <p className="text-[13px] tracking-[0.2em] text-slate-400">REFERENCES</p>
            <RvHeading as="h2" text="出典・注記" delay={0.1} className={`mt-3 ${SUBHEAD}`} />
            <ol className="mt-6 space-y-3 text-[13px] leading-[1.9] tracking-[0.04em] text-slate-600">
              {SOURCES.map((s, i) => (
                <li key={i} id={`source-${i + 1}`} className="flex scroll-mt-28 gap-3">
                  <span className="flex-none font-semibold text-[#10bdd4]">[{i + 1}]</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-slate-900/[0.06] pt-6 text-[12px] leading-[1.9] tracking-[0.04em] text-slate-400">
              ※ 掲載している数値は各調査による推計値であり、Somaの導入効果を示すものではありません。Somaは医療行為や治療を目的としたサービスではありません。
            </p>
          </div>
        </Rv>
      </section>

    </>
  );
}
