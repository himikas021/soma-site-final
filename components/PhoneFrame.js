// Phone frames site-wide are charcoal grey (#2E3236, the 使い方 page's original). Shared so every
// phone matches:
//   PHONE_BEZEL  – the body (add width, radius, padding where used)
//   PHONE_SCREEN – the inner edge line for the screen
export const PHONE_BEZEL_COLOR = "#2E3236";
export const PHONE_EDGE_COLOR = "#24282B"; // sides of the 3D phone
export const PHONE_BEZEL =
  "bg-[#2E3236] ring-1 ring-black/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_30px_50px_-24px_rgba(22,66,70,0.45)]";
export const PHONE_SCREEN = "";

// One phone frame for the アプリ page, so every phone there is the same size: 240px wide, screen in
// the app recording's aspect (720×1404, public/videos/soma-app-720.mp4).
// `screenClassName` styles the screen (background, padding); children fill it.
export default function PhoneFrame({ className = "", screenClassName = "bg-white", style, children }) {
  return (
    <div className={`w-[240px] shrink-0 rounded-[40px] p-3 ${PHONE_BEZEL} ${className}`} style={style}>
      <div className={`relative aspect-[720/1404] overflow-hidden rounded-[30px] ${PHONE_SCREEN} ${screenClassName}`}>{children}</div>
    </div>
  );
}
