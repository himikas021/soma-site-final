// Endless horizontal scroll of cards (used on 研究 and お知らせ).
// The children are rendered twice and the track slides left by exactly one copy (-50%), so the
// loop is seamless. Each copy carries its own trailing gap (pr-6) so the copy width + gap is
// exactly half the track. Hovering pauses it; the edges fade out; reduced motion turns it into a
// normal swipeable row. The second copy is inert so keyboard / screen readers only meet one set.
// vertical: stacks the cards in a column and slides up instead, with solid (unfaded) ends (two columns in opposite
// directions make the image wall on the 研究 page's VOICES section).
export default function Marquee({ children, duration = 60, reverse = false, vertical = false, className = "" }) {
  const copy = vertical ? "flex flex-none flex-col gap-5 pb-5" : "flex flex-none gap-6 pr-6";
  return (
    <div className={`marquee relative overflow-hidden ${vertical ? "marquee-v" : ""} ${className}`}>
      <div
        className={`marquee-track flex ${vertical ? "marquee-y flex-col" : "w-max"} ${reverse ? "marquee-reverse" : ""}`}
        style={{ "--marquee-dur": `${duration}s` }}
      >
        <div className={copy}>{children}</div>
        <div className={`marquee-dup ${copy}`} aria-hidden inert="">
          {children}
        </div>
      </div>
    </div>
  );
}
