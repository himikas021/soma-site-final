import Hero from "@/components/Hero";
import DemoForm from "@/components/DemoForm";

export const metadata = { title: "デモを依頼 | Soma" };

export default function Demo() {
  return (
    <>
      <Hero eyebrow="デモを依頼" lines={["Somaを、", "あなたの組織で。"]} sub="担当者より2営業日以内にご連絡いたします。" />
      <section className="mx-auto max-w-[1180px] px-3 py-24">
        <div className="max-w-[760px]"><DemoForm /></div>
      </section>
    </>
  );
}
