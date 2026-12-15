// Hero text block, rendered several times in identical layout (see Hero / HeroFx).
// variant:
//   "base"  — the real h1, charcoal on white; buttons reserved but hidden (the ui layer shows them)
//   "overlay" — aria-hidden duplicate; colour comes from the wrapper (deep teal, ribbon-clipped)
//   "ui"    — text hidden (keeps layout), real clickable buttons on top of everything

import { Chars } from "./Rv";

export const INK = { title: "#164246", sub: "#4a4f57" };

export default function HeroCopy({ eyebrow, lines, sub, children, large, variant = "base" }) {
  const base = variant === "base";
  const dup = variant === "overlay";
  const ui = variant === "ui";
  const Heading = base ? "h1" : "div";
  const hideText = ui ? "invisible" : "";

  return (
    <>
      {eyebrow && (
        <p
          aria-hidden={!base || undefined}
          style={base ? { color: INK.title } : undefined}
          className={`fade-up text-[16px] font-semibold tracking-[0.12em] ${hideText}`}
        >
          {eyebrow}
        </p>
      )}
      {/* text-wrap is set explicitly so the h1 and its div copies always break lines identically
          (globals.css gives h1 `balance` but other elements `pretty`, which made the copies drift).
          `wrap`, not `balance`: the lines are already set by hand, and Safari sometimes keeps a balance
          computed during an early, narrow layout, splitting every phrase onto its own line on reload. */}
      <Heading
        aria-hidden={!base || undefined}
        style={base ? { color: INK.title } : undefined}
        aria-label={base ? lines.join("").replace(/\|/g, "") : undefined}
        className={`max-w-[1080px] font-normal tracking-[0.1em] [text-wrap:wrap] ${hideText} ${
          large ? "mt-6 text-[30px] leading-[1.45] md:text-[46px]" : "mt-8 text-[30px] leading-[1.6] md:text-[46px]"
        }`}
      >
        {/* Letters rise one by one on load (CSS animation, .rv-chars-load in globals.css), so the
            h1 and its overlay copies animate in step. "|" in a line marks where it may wrap. */}
        {lines.map((l, i) => (
          <span key={l} className="rv-chars rv-chars-load block" style={{ "--d": `${0.15 + i * 0.18}s` }}>
            <Chars text={l} />
          </span>
        ))}
      </Heading>
      {/* Subtitle: outside the h1 (the h1 holds only the headline), same look and timing as before. */}
      {sub && (
        <p
          aria-hidden={!base || undefined}
          style={{ animationDelay: "0.15s", ...(base ? { color: INK.sub } : null) }}
          className={`fade-up block max-w-[1080px] font-normal leading-[1.7] tracking-[0.12em] [text-wrap:balance] ${hideText} ${
            large ? "mt-4 text-[18px] md:text-[24px]" : "mt-6 text-[18px] md:text-[24px]"
          }`}
        >
          {sub}
        </p>
      )}
      {children && (
        <div
          style={{ animationDelay: "0.4s" }}
          className={`fade-up ${large ? "mt-9" : "mt-14"} ${ui ? "pointer-events-auto visible" : "invisible"}`}
          aria-hidden={dup || undefined}
        >
          {children}
        </div>
      )}
    </>
  );
}
