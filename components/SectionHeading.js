import Rv, { Chars } from "./Rv";

// Section heading (GO-style): a brand-gradient rule in the left gutter that draws in, a Japanese
// eyebrow that fades up, and a large bold English title whose letters slide up one by one
// (the accent word rises as one piece; it uses the same charcoal as the title).
//
// Alignment: the text starts on the site's text column (52px from the frame on desktop, 32px on
// mobile, matching card content and the hero); the rule sits in the gutter to its left, running
// from the card edge to just before the text.
// size="go" uses GO's how-to-use proportions (bigger title and eyebrow, longer rule).
export default function SectionHeading({ eyebrow, title, accent, className = "", size = "default" }) {
  const go = size === "go";
  const label = accent ? `${title} ${accent}` : title;
  return (
    <div className={`px-5 md:px-10 ${className}`}>
      <div className="relative flex items-center">
        <Rv type="line" aria-hidden className={`absolute right-full mr-3 h-px w-5 bg-gradient-to-r from-soma-teal to-soma-blue ${go ? "md:mr-5 md:w-[84px]" : "md:w-7"}`} />
        <Rv as="p" type="fade" delay={0.1} className={`text-[14px] font-semibold tracking-[0.2em] text-slate-900 ${go ? "md:text-[18px]" : "md:text-[15px]"}`}>
          {eyebrow}
        </Rv>
      </div>
      <h2 aria-label={label} className={`mt-3 text-[32px] font-bold leading-none tracking-[0.04em] text-slate-900 ${go ? "md:mt-5 md:text-[88px]" : "md:mt-4 md:text-[56px]"}`}>
        <Rv as="span" type="chars" delay={0.2}>
          <Chars text={title} />
          {accent && (
            <>
              <span className="ch" style={{ "--i": title.length }} aria-hidden>{" "}</span>
              <span className="word" style={{ "--i": title.length + 1 }} aria-hidden>
                {accent}
              </span>
            </>
          )}
        </Rv>
      </h2>
    </div>
  );
}
