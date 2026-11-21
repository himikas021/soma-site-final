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

// Splits a string into per-character spans for type="chars" (spaces kept).
export function Chars({ text, offset = 0 }) {
  return Array.from(text).map((c, i) => (
    <span key={i} className="ch" style={{ "--i": i + offset }} aria-hidden>
      {c === " " ? " " : c}
    </span>
  ));
}

// Renders an array of lines as block spans for type="lines".
export function Lines({ lines }) {
  return lines.map((l, i) => (
    <span key={i} className="ln" style={{ "--i": i }}>
      {l}
    </span>
  ));
}
