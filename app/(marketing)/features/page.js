import HowToUse from "@/components/HowToUse";

export const metadata = { title: "使い方 | Soma" };

// Features page: GO-style "HOW TO USE" steps (components/HowToUse.js) with
// phone-frame placeholders for app screens.
export default function Features() {
  return (
    <>
      {/* No hero: the page opens on HOW TO USE; its gradient banner runs up to the top of the page,
          behind the floating navbar. */}
      <div className="bg-soma-mist">
        <HowToUse />
      </div>
    </>
  );
}
