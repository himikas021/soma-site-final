import HowToUse from "@/components/HowToUse";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "使い方",
  description: "Somaの使い方。会社のメールアドレスでログインし、セッションを始めて気になる部分を入力するまでの流れをステップごとにご紹介します。",
  path: "/features",
});

// Features page: GO-style "HOW TO USE" steps (components/HowToUse.js) with
// phone-frame placeholders for app screens.
export default function Features() {
  return (
    <>
      {/* No hero: the page opens on HOW TO USE; its gradient banner runs up to the top of the page,
          behind the floating navbar. */}
      <div className="bg-white">
        <HowToUse />
      </div>
    </>
  );
}
