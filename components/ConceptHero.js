import Rv, { Chars } from "./Rv";

// Concept page hero, modelled on PayPay's App Style Guide hero: a large, soft rounded diamond in
// the brand palette covers the left of the hero and dips below it, with a smaller rounded diamond
// peeking in at the lower left; the illustration (Desktop/SVG/i5port.svg) straddles the diamond's
// upper edge. Soft, blurred palette gradient (teal -> sky -> blue, with warm yellow/mint glows);
// the copy is white.
//
// The diamonds are rounded squares, rotated 45deg and flattened (scaleY .58), matching PayPay's
// edge angle (~30deg). Desktop only; phones get a rounded gradient band.
//
// Motion (once, on load): shapes rise in, the title letters rise, the dotted rule draws, the copy
// and illustration fade up. Parts of the illustration keep moving gently (built into
// public/img/concept-hero.svg).

// Deep enough behind the copy for white text (teal -> sky -> brand blue); yellow only as a glow.
const MAIN = "linear-gradient(135deg,#1FA9B3 0%,#2BB8BF 30%,#3FB0D9 62%,#4A8FE8 100%)";
const SOFT = "linear-gradient(135deg,#8FE3D6 0%,#62C9C8 45%,#67C1E3 100%)";

export default function ConceptHero() {
  return (
    <section className="relative overflow-x-clip bg-white pt-[88px]">
      {/* Shapes (desktop): positioned from the hero's bottom so the tip always dips ~120px below it */}
      <Rv type="fade" aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
        {/* Soft, blurred shapes: very round corners + blur, so the edges melt into the page */}
        <div
          className="absolute h-[1300px] w-[1300px] rounded-[420px] blur-[28px]"
          style={{
            left: "calc(26% - 650px)",
            top: "calc(100% + 120px - 533px - 650px)",
            transform: "scaleY(0.58) rotate(45deg)",
            background: MAIN,
          }}
        />
        {/* Warm glows drifting at the edges of the main shape */}
        <div
          className="absolute h-[520px] w-[620px] rounded-full opacity-95 blur-[70px]"
          style={{ left: "calc(34% - 120px)", top: "calc(100% - 520px)", background: "radial-gradient(closest-side,#FAFF77 0%,rgba(250,255,119,0.9) 35%,rgba(250,255,119,0) 100%)" }}
        />
        <div
          className="absolute h-[420px] w-[520px] rounded-full opacity-70 blur-[60px]"
          style={{ left: "-160px", top: "60px", background: "radial-gradient(closest-side,#8FE3D6,rgba(143,227,214,0))" }}
        />
        <div
          className="absolute h-[520px] w-[520px] rounded-[200px] opacity-90 blur-[30px]"
          style={{
            left: "calc(-260px - 90px)",
            top: "calc(100% + 300px - 260px)",
            transform: "scaleY(0.58) rotate(45deg)",
            background: SOFT,
          }}
        />
      </Rv>

      {/* Desktop: solid gradient across the very top (behind the header), fading into the diamond,
          so no white shows along the top edge or corners */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 hidden h-[360px] md:block"
        style={{
          // No brand-blue stop here: teal -> sky on the left, fading out to white toward the right,
          // so the top-right corner stays white and the diamond's edge reads clearly.
          background: "linear-gradient(90deg,#1FA9B3 0%,#2BB8BF 28%,#3FB0D9 50%,rgba(63,176,217,0) 78%)",
          WebkitMaskImage: "linear-gradient(to bottom,#000 0%,#000 45%,transparent 100%)",
          maskImage: "linear-gradient(to bottom,#000 0%,#000 45%,transparent 100%)",
        }}
      />

      {/* Phones: rounded gradient band behind all of the copy, flush with the top */}
      <div aria-hidden className="absolute inset-x-0 -top-6 rounded-b-[64px] md:hidden" style={{ background: MAIN, bottom: "calc((100vw - 24px) * 0.536 + 48px)" }} />

      <div className="relative mx-auto grid min-h-[620px] max-w-[1280px] items-center gap-6 px-3 pb-16 pt-10 md:min-h-[680px] md:grid-cols-12 md:pb-20 md:pt-6">
        {/* Copy */}
        <div className="px-5 text-white [text-shadow:0_1px_14px_rgba(10,70,90,0.22)] md:col-span-6 md:px-10 lg:px-5">
          <Rv as="p" type="fade" delay={0.2} className="text-[15px] font-semibold tracking-[0.2em] text-white/90">
            コンセプト
          </Rv>
          <h1 aria-label="見えない疲労がもたらす、企業の損失" className="mt-5 text-[32px] font-bold leading-[1.45] tracking-[0.08em] md:text-[48px]">
            <Rv as="span" type="chars" delay={0.3}>
              <Chars text="見えない疲労が" />
            </Rv>
            <Rv as="span" type="chars" delay={0.55}>
              <Chars text="もたらす、" />
            </Rv>
            <Rv as="span" type="chars" delay={0.8}>
              <Chars text="企業の損失" />
            </Rv>
          </h1>

          {/* Dotted rule with a dot (PayPay) */}
          <div className="relative mt-10 flex items-center" aria-hidden>
            <Rv type="fade" delay={1.1} className="h-3 w-3 flex-none rounded-full bg-white" />
            <Rv type="line" delay={1.15} className="ml-1 h-0 w-full max-w-[420px] border-t-2 border-dotted border-white/80" />
          </div>

          <Rv as="div" type="fade" delay={1.35} className="mt-8 max-w-[520px] space-y-4 text-[15px] leading-[2] tracking-[0.06em] text-white md:text-[16px]">
            <p>
              ソマティック・セラピーとは、「心」ではなく「身体の感覚」からストレスや心の疲れを癒やすアプローチのことです。強いストレスや不安を感じると、頭で大丈夫と思っていても、身体は無意識に緊張して固まってしまいます。
            </p>
            <p>
              深呼吸をしたり、軽く体を伸ばしたりして身体の緊張をほどくことで、自律神経が整い、自然と心もリラックスできるようになります。ゆったりとした音楽に合わせて身体をゆっくり動かすことも、心の健康を保つ助けになります。
            </p>
          </Rv>
        </div>

        {/* Illustration (animated SVG) */}
        <Rv type="fade" delay={0.6} className="relative md:col-span-6 md:-mr-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/concept-hero.svg"
            width={3060}
            height={1640}
            fetchPriority="high"
            alt="同僚がデスクの社員に声をかけ、笑顔で会話するイラスト"
            className="h-auto w-full md:origin-left md:scale-[1.08]"
          />
        </Rv>
      </div>
    </section>
  );
}
