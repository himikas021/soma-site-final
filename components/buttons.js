// Shared button looks, used by the navbar and the hero so the CTAs always match.
// Display (flex / inline-flex / hidden) and size (height, padding, text size) are set where used.

// Filled: teal (#1ECDCA) gradient pill with a glossy top edge (pair with <BtnDot /> for the yellow dot).
export const BTN_PRIMARY =
  "items-center gap-2 rounded-full bg-gradient-to-b from-[#4ADBD8] to-[#1ECDCA] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_18px_-8px_rgba(30,205,202,0.75)] transition hover:brightness-110 active:scale-[0.98]";

// Outline: teal (#1ECDCA) ring pill.
export const BTN_OUTLINE =
  "items-center rounded-full font-semibold text-[#1ECDCA] ring-[1.5px] ring-inset ring-[#1ECDCA] transition hover:bg-[#1ECDCA]/5 active:scale-[0.98]";

export function BtnDot() {
  return <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-soma-yellow" />;
}
