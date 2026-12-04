"use client";
import { useEffect, useRef } from "react";

// Scroll reveal, GO-style. Each <Rv> watches itself and adds `is-in` once it scrolls into view;
// the motion itself is pure CSS (globals.css, "Scroll reveals"), so it stays smooth and cheap.
//   type="fade"  – rises 28px and fades in (default)
//   type="line"  – a rule that draws from the left
//   type="wipe"  – an image / panel that wipes open (dir="left" | "right"); an inner .rv-zoom
//                  child settles from a slight zoom while it opens
//   type="chars" – text whose characters (from <Chars>) slide up out of a mask one by one
//   type="lines" – text whose lines (from <Lines>) fade up one after another
// `delay` (seconds) staggers neighbours. Reduced motion shows everything immediately.
export default function Rv({ as: Tag = "div", type = "fade", dir = "left", delay = 0, className = "", maskClassName = "", style, children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.01 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls = `rv rv-${type} ${type === "wipe" ? `from-${dir}` : ""} ${className}`;
  return (
    <Tag ref={ref} className={cls} style={{ "--d": `${delay}s`, ...style }} {...rest}>
      {/* Wipes clip an inner layer: a fully clipped element can't be seen by IntersectionObserver. */}
      {type === "wipe" ? <div className={`rv-mask h-full w-full ${maskClassName}`}>{children}</div> : children}
    </Tag>
  );
}

// Letters for type="chars": every character rises in one after another.
//   <Chars text="CONCEPT" />
//   <Chars parts={["からだのこわばりを、", "\n", "Somaでほどく。"]} />
// `parts` items: a string, { text, className } (styled run), or { br: "md:hidden" } (a <br> with
// a class). In strings, "\n" is a line break, " " a normal space (a line may break there) and "|"
// an invisible spot where a long Japanese line may break. Everything between two break spots is
// one unit that never splits (so no "C / ONCEPT" or one-character last lines); each unit is also
// the mask its letters rise out of. A break spot is added after 、 and 。 automatically.
// The stagger shrinks for long text so the whole heading lands within ~0.8s + 0.95s.
const JA = /[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]/; // kana, kanji, JP punctuation, full-width forms

export function Chars({ text, parts, step }) {
  const items = parts ?? [text];
  // tokens: { c, cls } | { sp: true } (space) | { soft: true } | { br: className|"" }
  const tokens = [];
  items.forEach((it) => {
    if (it && typeof it === "object" && "br" in it) return tokens.push({ br: it.br || "" });
    const str = typeof it === "string" ? it : it.text;
    const cls = typeof it === "string" ? "" : it.className || "";
    for (const c of Array.from(str)) {
      if (c === "\n") tokens.push({ br: "" });
      else if (c === " ") tokens.push({ sp: true });
      else if (c === "|") tokens.push({ soft: true });
      else {
        tokens.push({ c: c === " " ? " " : c, cls });
        if (c === "、" || c === "。") tokens.push({ soft: true });
      }
    }
  });

  // Japanese headings stay still (no letter rise); only Latin titles animate.
  const still = tokens.some((t) => t.c && JA.test(t.c));
  const count = tokens.filter((t) => t.c).length;
  const st = step ?? Math.min(0.045, 0.8 / Math.max(count, 1));
  const out = [];
  let unit = [];
  let n = 0;
  const flush = () => {
    if (!unit.length) return;
    out.push(
      <span key={`u${out.length}`} className="u" aria-hidden>
        {unit}
      </span>
    );
    unit = [];
  };
  tokens.forEach((t, k) => {
    if (t.c) {
      unit.push(
        <span key={k} className={`ch ${still ? "ch-still" : ""} ${t.cls}`} style={{ "--t": `${(n++ * st).toFixed(3)}s` }}>
          {t.c}
        </span>
      );
      return;
    }
    flush();
    if (t.sp) out.push(" ");
    else if (t.br !== undefined) out.push(<br key={`b${k}`} className={t.br || undefined} />);
    // soft: flushing the unit is enough (units are inline-blocks, so the line may break between them)
  });
  flush();
  return out;
}

// Plain text of `parts`/`text`, for the heading's aria-label (the letters themselves are aria-hidden).
export function charsLabel({ text, parts }) {
  return (parts ?? [text]).map((it) => (typeof it === "string" ? it : it.text ?? "")).join("").replace(/[\n|]/g, "").replace(/ /g, " ");
}

// A heading whose letters rise in one by one: <RvHeading as="h2" parts={[...]} className="..." />.
export function RvHeading({ as: Tag = "h2", text, parts, delay = 0, className = "", step }) {
  return (
    <Tag aria-label={charsLabel({ text, parts })} className={className}>
      <Rv as="span" type="chars" delay={delay}>
        <Chars text={text} parts={parts} step={step} />
      </Rv>
    </Tag>
  );
}

// Renders an array of lines as block spans for type="lines".
export function Lines({ lines }) {
  return lines.map((l, i) => (
    <span key={i} className="ln" style={{ "--i": i }}>
      {l}
    </span>
  ));
}
