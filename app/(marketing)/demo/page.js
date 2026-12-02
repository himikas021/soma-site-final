import Hero from "@/components/Hero";
import DemoForm from "@/components/DemoForm";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "デモを依頼",
  description: "Somaを、あなたの組織で。企業向けソマティック・ケアプログラムSomaのデモのご依頼はこちら。担当者より2営業日以内にご連絡いたします。",
  path: "/demo",
});

export default function Demo() {
  return (
    <>
      <Hero eyebrow="デモを依頼" lines={["Somaを、", "あなたの組織で。"]} sub="担当者より2営業日以内にご連絡いたします。" />
      <section className="mx-auto max-w-[1280px] px-3 py-24">
        <div className="max-w-[760px]"><DemoForm /></div>
      </section>
    </>
  );
}
