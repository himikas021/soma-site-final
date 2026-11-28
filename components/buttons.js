// Shared button looks, used by the navbar and the hero so the CTAs always match.
// Display (flex / inline-flex / hidden) and size (height, padding, text size) are set where used.

// Filled: teal (#1ECDCA) gradient pill with a glossy top edge (pair with <BtnDot /> for the yellow dot).
// Hover: turns into the ghost look (white fill, teal ring, teal text); the dot turns teal too.
// group/btn is a named group so a hovered parent card can't trigger the dot.
export const BTN_PRIMARY =
  "group/btn items-center gap-2 rounded-full bg-gradient-to-b from-[#4ADBD8] to-[#1ECDCA] font-semibold text-white ring-[1.5px] ring-inset ring-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_18px_-8px_rgba(30,205,202,0.75)] transition duration-300 hover:bg-none hover:bg-white hover:text-[#1ECDCA] hover:shadow-none hover:ring-[#1ECDCA] active:scale-[0.98]";

// Filled white pill for teal / dark backgrounds (e.g. the for-you closing band).
// Hover: ghost on dark (transparent fill, white ring, white text).
export const BTN_PRIMARY_ON_DARK =
  "items-center gap-2 rounded-full bg-white font-semibold text-[#14a3a0] ring-[1.5px] ring-inset ring-white shadow-[0_10px_24px_-10px_rgba(13,60,80,0.45)] transition duration-300 hover:bg-transparent hover:text-white hover:shadow-none active:scale-[0.98]";

// Outline (ghost): teal (#1ECDCA) ring pill. On hover it fills to the primary teal with white text.
// hover:bg-* must beat the bg-white / bg-white/80 that call sites add, which it does (variants sort later).
export const BTN_OUTLINE =
  "items-center rounded-full font-semibold text-[#1ECDCA] ring-[1.5px] ring-inset ring-[#1ECDCA] transition-colors duration-300 hover:bg-[#1ECDCA] hover:text-white active:scale-[0.98]";

export function BtnDot() {
  return <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-soma-yellow transition-colors duration-300 group-hover/btn:bg-[#1ECDCA]" />;
}
