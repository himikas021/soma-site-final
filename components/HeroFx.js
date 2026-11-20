"use client";
import { useCallback, useRef } from "react";
import MeshGradient, { edgeX } from "./MeshGradient";
import HeroCopy from "./HeroCopy";

// Everything above the base copy:
//   1. WebGL gradient (covers the base copy wherever the ribbon flows)
//   2. ink copy — the same text in deep teal, clip-pathed every frame to the ribbon's wave edge
//      (edgeX mirrors the shader), so overlapping characters turn teal and letters over the
//      white page are never touched (they stay charcoal). Plain colour: no blend, no outline.
//   3. ui copy — real buttons on top

const STEPS = 28;

export default function HeroFx({ frame, ...copy }) {
  const ink = useRef(null);

  const onFrame = useCallback((t, w, h) => {
    if (!w || !h) return;
    const aspect = w / h;
    let pts = "";
    for (let i = 0; i <= STEPS; i++) {
      const y = i / STEPS;
      pts += `${(edgeX(y, t, aspect) * w).toFixed(1)}px ${(y * h).toFixed(1)}px,`;
    }
    const clip = `polygon(${pts}${w + 2}px ${h}px, ${w + 2}px 0px)`;
    if (ink.current) ink.current.style.clipPath = clip;
  }, []);

  const overlay = "pointer-events-none absolute inset-0 flex flex-col pt-[88px]";
  // Until the first frame arrives, show nothing rather than an unclipped overlay.
  const hidden = { clipPath: "inset(0 0 0 100%)" };

  return (
    <>
      <MeshGradient className="pointer-events-none absolute inset-0 h-full w-full" onFrame={onFrame} />

      <div ref={ink} aria-hidden style={hidden} className={`${overlay} hero-ink-teal select-none`}>
        <div className={frame}>
          <HeroCopy {...copy} variant="overlay" />
        </div>
      </div>

      <div className={overlay}>
        <div className={frame}>
          <HeroCopy {...copy} variant="ui" />
        </div>
      </div>
    </>
  );
}
