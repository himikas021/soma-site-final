import Hero from "@/components/Hero";
import Bento from "@/components/Bento";
import CtaBand from "@/components/CtaBand";
import { PhoneTap, TokensCard, VitalityMini, RoiCard } from "@/components/Mockups";

export const metadata = { title: "機能 | Soma" };

export default function Features() {
  return (
    <>
      <Hero eyebrow="機能" lines={["手動入力ゼロ。", "トークンに触れるだけで始まるケア"]} />

      <section id="tokens" className="mx-auto max-w-[1180px] scroll-mt-10 px-6 py-24 md:px-16">
        <div className="grid items-center gap-12 rounded-[24px] bg-white p-10 shadow-soft md:p-14 lg:grid-cols-2">
          <div>
            <p className="text-[13px] tracking-[0.2em] text-slate-400">NFC TOKENS</p>
            <h2 className="mt-4 text-[26px] leading-[1.6] tracking-[0.06em] text-slate-900 md:text-[34px]">感情別トークンを<br />スマホにかざすだけ</h2>
            <p className="mt-8 text-[16px] leading-[2.1] text-slate-600">
              ウェルカムキットに含まれる感情別の『NFCトークン（不安・根付・エネルギ）』をスマホにかざすだけ。面倒な入力なしに、3分間のソマティック（身体）セッションが自動で記録・開始されます。評価されない、急かされない、あなただけのペースを取り戻す時間。
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-8">
            <PhoneTap />
            <TokensCard />
          </div>
        </div>
      </section>

      <section id="dashboard" className="mx-auto max-w-[1180px] scroll-mt-10 px-6 pb-24 md:px-16">
        <div className="grid items-center gap-12 rounded-[24px] bg-white p-10 shadow-soft md:p-14 lg:grid-cols-2">
          <div className="order-2 flex flex-wrap justify-center gap-6 lg:order-1">
            <div className="w-[300px]"><VitalityMini /></div>
            <RoiCard />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-[13px] tracking-[0.2em] text-slate-400">HR DASHBOARD</p>
            <h2 className="mt-4 text-[26px] leading-[1.6] tracking-[0.06em] text-slate-900 md:text-[34px]">個人を特定せず、<br />組織の回復を可視化</h2>
            <p className="mt-8 text-[16px] leading-[2.1] text-slate-600">
              会社活力性スコアと、予防できたプレゼンティーズム損失を一つの画面に。従業員の氏名は表示されません。ホワイト500・健康経営報告書もPDFで出力できます。
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1180px] px-6 pb-24 md:px-16">
        <Bento />
      </section>

      <CtaBand />
    </>
  );
}
