import HeroCopy from "./HeroCopy";
import HeroFx from "./HeroFx";

// Shared hero. Paint order (DOM order, no z-index — the blend layers must share a stacking
// context with the canvas):
//   1. base copy — the real h1, charcoal #1a1a1a; shows wherever the page behind is white
//   2. HeroFx — gradient canvas, then the ribbon-clipped shade + colour-dodge copies, then buttons
// The header floats above all of this from the layout.

export default function Hero(props) {
  const { large = false } = props;
  const frame = `mx-auto w-full max-w-[1180px] border-x border-slate-900/[0.06] px-6 md:px-16 ${
    large ? "flex flex-1 flex-col justify-center py-12" : "pb-28 pt-16 md:pt-20"
  }`;

  return (
    <section
      className={`relative overflow-hidden bg-white pt-[88px] ${
        // large: hero fills the rest of the first screen below the announcement bar (45px)
        large ? "flex min-h-[calc(100svh-45px)] flex-col" : ""
      }`}
    >
      {/* 1. base copy (in flow — sets the height) */}
      <div className={`relative ${frame}`}>
        <HeroCopy {...props} variant="base" />
      </div>

      {/* 2. gradient + overlapping-text effects + buttons */}
      <HeroFx {...props} frame={frame} />
    </section>
  );
}
