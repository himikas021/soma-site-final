import Link from "next/link";
import VitalityRing from "@/components/dashboard/VitalityRing";
import PdfButton from "@/components/dashboard/PdfButton";

export const metadata = {
  title: { absolute: "ダッシュボード | Soma HR" },
  robots: { index: false, follow: false },
};

// Aggregate, anonymised figures only — no individual employee data is shown.
const WEEKS = [61, 63, 62, 66, 68, 67, 71, 74];
const DEPTS = [
  { name: "営業部", v: 69, n: 48 },
  { name: "開発部", v: 77, n: 62 },
  { name: "カスタマーサクセス", v: 72, n: 31 },
  { name: "コーポレート", v: 80, n: 19 },
];
const STATS = [
  { label: "今月の利用率", value: "82%", delta: "+6pt" },
  { label: "平均セッション/人", value: "9.4回", delta: "+1.2" },
];

function Card({ className = "", children }) {
  return <div className={`rounded-[24px] bg-white p-8 shadow-soft print:shadow-none print:ring-1 print:ring-slate-200 ${className}`}>{children}</div>;
}

export default function Dashboard() {
  const max = Math.max(...WEEKS);
  return (
    <div className="min-h-screen bg-soma-mist">
      <header className="border-b border-slate-900/[0.06] bg-white">
        <div className="mx-auto flex h-20 max-w-[1280px] items-center justify-between px-8 md:px-[52px] lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-[24px] font-semibold tracking-[0.06em] text-slate-900">Soma</Link>
            <span className="rounded-full bg-soma-yellow px-3 py-1 text-[12px] font-semibold text-slate-800">HR</span>
          </div>
          <div className="flex items-center gap-4 print:hidden">
            <PdfButton />
            <Link href="/login" className="text-[14px] text-slate-500 hover:text-soma-blue">ログアウト</Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-8 md:px-[52px] lg:px-8 py-12">
        <div className="fade-up">
          <p className="text-[13px] font-semibold tracking-[0.2em] text-soma-teal">2026年11月</p>
          <h1 className="mt-2 text-[30px] tracking-[0.04em] text-[#164246]">組織ウェルビーイング概況</h1>
          <p className="mt-2 text-[14px] text-slate-500">全データは匿名・集計値です。個人を特定できる情報は含まれません。</p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Card className="flex flex-col items-center justify-center md:row-span-2">
            <VitalityRing value={74} />
            <p className="mt-6 text-[14px] text-slate-600">前月比 <span className="font-semibold text-soma-blue">+3pt</span></p>
          </Card>

          <Card className="relative overflow-hidden md:col-span-2">
            <div className="tile-bg tile-arc pointer-events-none absolute inset-0 opacity-40 print:hidden" />
            <div className="relative">
              <p className="text-[14px] font-semibold text-slate-700">導入効果（ROI 試算）</p>
              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="text-[44px] font-semibold leading-none text-slate-900">350<span className="ml-1 text-[20px]">時間</span></p>
                  <p className="mt-2 text-[13px] text-slate-500">削減されたプレゼンティーイズム損失</p>
                </div>
                <div>
                  <p className="text-[44px] font-semibold leading-none text-slate-900">1,200,000<span className="ml-1 text-[20px]">円</span></p>
                  <p className="mt-2 text-[13px] text-slate-500">推定生産性改善額（四半期）</p>
                </div>
              </div>
            </div>
          </Card>

          {STATS.map((s) => (
            <Card key={s.label} className="p-7">
              <p className="text-[13px] text-slate-500">{s.label}</p>
              <p className="mt-3 text-[32px] font-semibold text-slate-900">{s.value}</p>
              <p className="mt-1 text-[13px] font-semibold text-soma-teal">{s.delta}</p>
            </Card>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-5">
          <Card className="md:col-span-3">
            <p className="text-[14px] font-semibold text-slate-700">バイタリティ推移（週次）</p>
            <div className="mt-8 flex h-[180px] items-end gap-3">
              {WEEKS.map((w, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <span className="text-[11px] text-slate-400">{w}</span>
                  <div
                    className={`w-full rounded-t-md ${i === WEEKS.length - 1 ? "bg-soma-blue" : "bg-soma-sky/50"}`}
                    style={{ height: `${(w / max) * 140}px` }}
                  />
                  <span className="text-[11px] text-slate-400">W{i + 1}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="md:col-span-2">
            <p className="text-[14px] font-semibold text-slate-700">部署別スコア</p>
            <ul className="mt-6 space-y-5">
              {DEPTS.map((d) => (
                <li key={d.name}>
                  <div className="flex justify-between text-[13px]">
                    <span className="text-slate-700">{d.name}<span className="ml-2 text-slate-400">{d.n}名</span></span>
                    <span className="font-semibold text-slate-900">{d.v}%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-slate-100">
                    <div className="h-2 rounded-full bg-gradient-to-r from-soma-teal to-soma-blue" style={{ width: `${d.v}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[11px] leading-relaxed text-slate-400">5名未満の部署は匿名性保護のため非表示</p>
          </Card>
        </div>
      </main>
    </div>
  );
}
