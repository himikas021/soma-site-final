import Rv, { Chars } from "./Rv";

// Section heading (GO-style): a brand-gradient rule in the left gutter that draws in, a Japanese
// eyebrow that fades up, and a large bold English title whose letters slide up one by one
// (the accent word rises as one piece; it uses the same charcoal as the title).
//
// Alignment: the text starts on the site's text column (52px from the frame on desktop, 32px on
// mobile, matching card content and the hero); the rule sits in the gutter to its left, running
// from the card edge to just before the text.
// size="go" uses GO's how-to-use proportions (bigger title and eyebrow, longer rule).
// Sub-heading looks from ABOUT SOMA (components/AboutSoma.js): Japanese title 20px bold / 0.1em,
// with an optional English line in brand blue under it. Shared so every heading matches.
export const SUBHEAD = "text-[18px] font-bold leading-[1.6] tracking-[0.1em] text-slate-900 md:text-[20px]";
export const SUBHEAD_EN = "text-[14px] font-bold tracking-[0.1em] text-soma-blue";

// `as` sets the heading level (h2 by default; h1 when used as a page's main heading).
// `titleClassName` replaces the title's size classes (e.g. a smaller title in a narrow column).
// `nowrap` keeps the title in one piece: the letters are separate inline-blocks (for the rise-in),
// so without it a line can break mid-word ("TECHNOLO / GY"); with it, it can only break before the accent.
export default function SectionHeading({ eyebrow, title, accent, className = "", size = "default", as: H = "h2", titleClassName, nowrap = false }) {
  const go = size === "go";
  const label = accent ? `${title} ${accent}` : title;
  return (
    <div className={`px-5 md:px-10 lg:px-5 ${className}`}>
      <div className="relative flex items-center">
        <Rv type="line" aria-hidden className={`absolute right-full mr-3 h-px w-5 bg-gradient-to-r from-soma-teal to-soma-blue ${go ? "md:mr-5 md:w-[84px]" : "md:w-7"}`} />
        <Rv as="p" type="fade" delay={0.1} className={`text-[14px] font-semibold tracking-[0.2em] text-slate-900 ${go ? "md:text-[18px]" : "md:text-[15px]"}`}>
          {eyebrow}
        </Rv>
      </div>
      <H aria-label={label} className={`mt-3 font-bold tracking-[0.04em] text-slate-900 ${titleClassName ?? `text-[32px] leading-none ${go ? "md:mt-5 md:text-[88px]" : "md:mt-4 md:text-[56px]"}`}`}>
        <Rv as="span" type="chars" delay={0.2}>
          {nowrap ? <span className="whitespace-nowrap"><Chars text={title} /></span> : <Chars text={title} />}
          {accent && (
            <>
              {/* plain space (not an inline-block NBSP) so it vanishes when the accent wraps */}
              {" "}
              <span className="word" style={{ "--i": title.length + 1 }} aria-hidden>
                {accent}
              </span>
            </>
          )}
        </Rv>
      </H>
    </div>
  );
}
