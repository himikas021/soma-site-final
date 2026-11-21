"use client";
import { useState } from "react";
import { BTN_PRIMARY, BTN_OUTLINE, BtnDot } from "./buttons";

const field = "mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-[15px] outline-none transition focus:border-soma-blue focus:ring-4 focus:ring-soma-blue/10";

export default function DemoForm() {
  const [sent, setSent] = useState(false);
  if (sent) {
    return (
      <div className="rounded-[24px] bg-white px-5 py-14 text-center shadow-soft md:px-10">
        <p className="text-[24px] tracking-[0.06em] text-slate-900">ありがとうございます。</p>
        <p className="mt-4 text-slate-500">内容を確認のうえ、担当者よりご連絡いたします。</p>
      </div>
    );
  }
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); setSent(true); }}
      className="space-y-6 rounded-[24px] bg-white px-5 py-10 shadow-soft md:px-10 md:py-14"
    >
      <label className="block text-[14px] text-slate-700">会社名<input required className={field} /></label>
      <label className="block text-[14px] text-slate-700">ご担当者名<input required className={field} /></label>
      <label className="block text-[14px] text-slate-700">社用メールアドレス<input required type="email" className={field} /></label>
      <label className="block text-[14px] text-slate-700">従業員数
        <select required className={field} defaultValue="">
          <option value="" disabled>選択してください</option>
          <option>1〜50名</option>
          <option>51〜300名</option>
          <option>301〜1,000名</option>
          <option>1,001名以上</option>
        </select>
      </label>
      <label className="block text-[14px] text-slate-700">ご相談内容（任意）<textarea rows={4} className={field} /></label>
      <button className={`flex h-14 w-full justify-center text-[16px] ${BTN_PRIMARY}`}><BtnDot />送信する</button>
    </form>
  );
}
