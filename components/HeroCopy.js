// Hero text block, rendered several times in identical layout (see Hero / HeroFx).
// variant:
//   "base"  — the real h1, charcoal on white; buttons reserved but hidden (the ui layer shows them)
//   "overlay" — aria-hidden duplicate; colour comes from the wrapper (deep teal, ribbon-clipped)
//   "ui"    — text hidden (keeps layout), real clickable buttons on top of everything

export const INK = { title: "#1a1a1a", sub: "#4a4f57" };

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
      <Heading
        aria-hidden={!base || undefined}
        style={{ animationDelay: "0.15s", ...(base ? { color: INK.title } : null) }}
        className={`fade-up max-w-[1080px] font-normal tracking-[0.1em] ${hideText} ${
          large ? "mt-6 text-[30px] leading-[1.45] md:text-[46px]" : "mt-8 text-[30px] leading-[1.6] md:text-[46px]"
        }`}
      >
        {lines.map((l) => (
          <span key={l} className="block">{l}</span>
        ))}
        {sub && (
          <span
            style={base ? { color: INK.sub } : undefined}
            className={`block leading-[1.7] tracking-[0.12em] ${
              large ? "mt-4 text-[18px] md:text-[24px]" : "mt-6 text-[18px] md:text-[24px]"
            }`}
          >
            {sub}
          </span>
        )}
      </Heading>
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
