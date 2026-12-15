"use client";
import { useState } from "react";
import { BTN_PRIMARY, BtnDot } from "./buttons";

const field =
  "mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-[15px] text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#1ECDCA] focus:ring-4 focus:ring-[#1ECDCA]/15";

const PURPOSES = [
  {
    id: "demo",
    label: "サービスデモのご依頼",
    sub: "アプリ・管理画面のご紹介",
    placeholder: "ご希望の日時や、確認したい機能・課題などがあればご記入ください。",
  },
  {
    id: "about",
    label: "Somaについて詳しく知りたい",
    sub: "サービス概要・資料のご請求",
    placeholder: "ご関心のある点や、お知りになりたい内容があればご記入ください。",
  },
  {
    id: "pricing",
    label: "料金・導入プランのご相談",
    sub: "お見積り・福利厚生としての導入",
    placeholder: "導入予定時期や対象人数、ご予算感などがあればご記入ください。",
  },
  {
    id: "eligibility",
    label: "勤務先での利用資格の確認",
    sub: "導入状況の確認・会社への導入希望",
    placeholder: "お勤め先での導入状況の確認や、人事ご担当者さまへのご案内希望などをご記入ください。",
  },
  {
    id: "partner",
    label: "パートナーシップ・協業",
    sub: "健保組合・代理店・福利厚生事業者さま",
    placeholder: "ご提案・協業のイメージやご相談内容をご記入ください。",
  },
  {
    id: "other",
    label: "取材・その他のお問合せ",
    sub: "メディア掲載・講演・その他のご相談",
    placeholder: "お問合せ内容をご記入ください。",
  },
];

const ROLES = [
  "企業・法人（人事・総務・健康経営ご担当者）",
  "経営層・役員",
  "健康保険組合・共済組合",
  "コンサルタント・代理店・福利厚生事業者",
  "従業員（勤務先への導入希望・利用資格の確認）",
  "メディア・報道関係者",
  "その他",
];

const EMPLOYEE_COUNTS = [
  "1〜50名",
  "51〜300名",
  "301〜1,000名",
  "1,001〜5,000名",
  "5,001名以上",
  "わからない・該当しない",
];

function Req() {
  return <span className="ml-1.5 text-[12px] font-medium text-[#10bdd4]">必須</span>;
}

export default function DemoForm() {
  const [purpose, setPurpose] = useState("demo");
  const [role, setRole] = useState("");
  const [sent, setSent] = useState(false);

  const selectedPurpose = PURPOSES.find((p) => p.id === purpose) ?? PURPOSES[0];
  const needsSize =
    purpose !== "eligibility" &&
    role !== "従業員（勤務先への導入希望・利用資格の確認）" &&
    role !== "メディア・報道関係者";

  if (sent) {
    return (
      <div className="rounded-[24px] bg-white px-5 py-14 text-center shadow-soft ring-1 ring-slate-900/[0.05] md:px-10">
        <p className="inline-flex items-center gap-2 rounded-full bg-soma-mist px-4 py-1.5 text-[13px] font-semibold tracking-[0.06em] text-slate-700">
          <span aria-hidden className="h-2 w-2 rounded-full bg-[#1ECDCA]" />
          {selectedPurpose.label}
        </p>
        <p className="mt-5 text-[24px] tracking-[0.06em] text-slate-900">お問合せありがとうございます。</p>
        <p className="mt-4 text-[15px] leading-relaxed text-slate-500">
          内容を確認のうえ、担当者より2営業日以内にご連絡いたします。
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-8 text-[14px] font-semibold text-[#10bdd4] underline-offset-4 hover:underline"
        >
          別のお問合せを送る
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="space-y-6 rounded-[24px] bg-white px-5 py-10 shadow-soft ring-1 ring-slate-900/[0.05] md:px-10 md:py-14"
    >
      {/* Inquiry purpose (radio card grid) */}
      <fieldset>
        <legend className="text-[14px] text-slate-700">
          お問合せの目的<Req />
        </legend>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {PURPOSES.map((p) => {
            const active = purpose === p.id;
            return (
              <label
                key={p.id}
                className={`flex cursor-pointer items-start gap-3 rounded-xl px-4 py-3.5 transition ${
                  active
                    ? "bg-[#F0FBF9] ring-2 ring-[#1ECDCA]"
                    : "bg-white ring-1 ring-slate-200 hover:ring-slate-300"
                }`}
              >
                <input
                  type="radio"
                  name="purpose"
                  value={p.id}
                  checked={active}
                  onChange={() => setPurpose(p.id)}
                  required
                  className="sr-only"
                />
                <span
                  aria-hidden
                  className={`mt-1 flex h-4 w-4 flex-none items-center justify-center rounded-full border transition ${
                    active ? "border-[#1ECDCA] bg-[#1ECDCA]" : "border-slate-300 bg-white"
                  }`}
                >
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-semibold leading-snug text-slate-900">{p.label}</span>
                  <span className="mt-0.5 block text-[12px] leading-relaxed text-slate-500">{p.sub}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Role / organization type (modeled on Hinge Health's "Tell us about yourself") */}
      <label className="block text-[14px] text-slate-700">
        ご立場<Req />
        <select
          required
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className={field}
        >
          <option value="" disabled>選択してください</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </label>

      {/* Company + Department */}
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-[14px] text-slate-700">
          会社名・組織名<Req />
          <input required placeholder="株式会社Soma" className={field} />
        </label>
        <label className="block text-[14px] text-slate-700">
          部署・役職（任意）
          <input placeholder="人事部 健康経営推進担当" className={field} />
        </label>
      </div>

      {/* Name + Phone */}
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-[14px] text-slate-700">
          お名前<Req />
          <input required placeholder="山田 花子" className={field} />
        </label>
        <label className="block text-[14px] text-slate-700">
          電話番号（任意）
          <input type="tel" placeholder="03-1234-5678" className={field} />
        </label>
      </div>

      {/* Email + Employee count */}
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block text-[14px] text-slate-700">
          メールアドレス<Req />
          <input required type="email" placeholder="name@company.co.jp" className={field} />
        </label>
        <label className="block text-[14px] text-slate-700">
          従業員数{needsSize ? <Req /> : <span className="ml-1.5 text-[12px] text-slate-400">（任意）</span>}
          <select required={needsSize} className={field} defaultValue="">
            <option value="" disabled>選択してください</option>
            {EMPLOYEE_COUNTS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>

      {/* Message */}
      <label className="block text-[14px] text-slate-700">
        ご相談・お問合せ内容（任意）
        <textarea rows={4} placeholder={selectedPurpose.placeholder} className={field} />
      </label>

      <button className={`flex h-14 w-full justify-center text-[16px] ${BTN_PRIMARY}`}>
        <BtnDot />
        送信する
      </button>
    </form>
  );
}
