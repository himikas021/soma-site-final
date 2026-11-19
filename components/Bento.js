import Link from "next/link";
import { PhoneTap, SessionPlayer, VitalityMini, TokensCard, CheckInChat, RoiCard } from "./Mockups";

function Expand({ href, solid }) {
  return (
    <Link
      href={href}
      aria-label="詳しく見る"
      className={`absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-lg transition hover:scale-105 ${
        solid ? "bg-soma-blue text-white" : "bg-soma-mist text-soma-blue"
      }`}
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
        <path d="M10 2h4v4M6 14H2v-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}

function Tile({ title, href, solid, bg, big, className = "", children }) {
  return (
    <div className={`group relative overflow-hidden rounded-[24px] bg-white shadow-soft ring-1 ring-slate-900/[0.05] ${className}`}>
      <div className={`tile-bg absolute inset-0 ${bg}`} aria-hidden />
      <Expand href={href} solid={solid} />
      <h3 className={`relative z-10 whitespace-pre-line pl-8 pr-24 pt-8 font-normal leading-[1.5] tracking-[0.03em] text-slate-900 ${big ? "text-[22px] lg:text-[30px]" : "text-[22px] lg:text-[24px]"}`}>
        {title}
      </h3>
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export default function Bento() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Tile
          title={"NFCトークンに触れるだけで\n3分間のソマティック・ケアを開始"}
          href="/features#tokens"
          solid
          big
          bg="tile-sweep"
          className="min-h-[640px]"
        >
          <div className="mt-12 flex items-end justify-center gap-8 px-6 pb-10 md:justify-start md:pl-16">
            <div className="hidden md:block"><PhoneTap /></div>
            <div className="md:hidden"><PhoneTap /></div>
            <div className="hidden translate-y-[-40px] xl:block"><SessionPlayer /></div>
          </div>
        </Tile>
        <Tile title={"組織の活力を\nひと目で把握"} href="/features#dashboard" bg="tile-rise" className="min-h-[640px]">
          <div className="px-8 pb-8 pt-10"><VitalityMini /></div>
        </Tile>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Tile title={"感情別トークンで\n入力の手間はゼロ"} href="/features#tokens" bg="tile-lines" className="min-h-[560px]">
          <div className="flex justify-center px-6 pb-10 pt-16"><TokensCard /></div>
        </Tile>
        <Tile title={"評価されない、\n急かされない時間"} href="/concept" solid bg="tile-dots" className="min-h-[560px]">
          <div className="flex justify-center px-6 pb-10 pt-12"><CheckInChat /></div>
        </Tile>
        <Tile title={"見えない損失を\n可視化するROI"} href="/features#dashboard" bg="tile-arc" className="min-h-[560px]">
          <div className="flex justify-center px-6 pb-10 pt-16"><RoiCard /></div>
        </Tile>
      </div>
    </div>
  );
}
