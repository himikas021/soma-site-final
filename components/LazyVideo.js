"use client";
import { useEffect, useRef } from "react";

// Muted, looping autoplay video that only downloads once it's about to scroll into view.
// A copy hidden with display:none (e.g. the desktop/mobile twins in Bento) never intersects,
// so it never downloads. Until then the poster shows, exactly as before.
export default function LazyVideo({ src, poster, className = "", ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const start = () => {
      if (v.getAttribute("src")) return;
      v.src = src;
      v.play().catch(() => {});
    };
    if (!("IntersectionObserver" in window)) return start();
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          start();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  return <video ref={ref} poster={poster} className={className} muted loop playsInline preload="none" {...rest} />;
}
