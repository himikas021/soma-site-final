"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { BTN_PRIMARY, BTN_OUTLINE, BtnDot } from "./buttons";

const field =
  "mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-[15px] outline-none transition focus:border-soma-blue focus:ring-4 focus:ring-soma-blue/10";

// NOTE: front-end only. No authentication is performed yet.
export default function LoginForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setBusy(true);
        router.push("/dashboard");
      }}
      className="space-y-6"
    >
      <label className="block text-[14px] text-slate-700">
        社用メールアドレス
        <input required type="email" autoComplete="username" placeholder="hr@example.co.jp" className={field} />
      </label>
      <label className="block text-[14px] text-slate-700">
        <span className="flex items-center justify-between">
          パスワード
          <button type="button" onClick={() => setShow((s) => !s)} className="text-[13px] text-soma-blue">
            {show ? "隠す" : "表示"}
          </button>
        </span>
        <input required type={show ? "text" : "password"} autoComplete="current-password" className={field} />
      </label>
      <div className="flex items-center justify-between text-[13px]">
        <label className="flex items-center gap-2 text-slate-600">
          <input type="checkbox" className="h-4 w-4 accent-soma-blue" /> ログイン状態を保持
        </label>
        {/* Password reset isn't built yet: shown as text, not a dead "#" link. */}
        <span aria-disabled="true" className="cursor-default text-soma-blue">パスワードをお忘れの方</span>
      </div>
      <button
        disabled={busy}
        className={`flex h-14 w-full justify-center text-[16px] disabled:opacity-60 ${BTN_PRIMARY}`}
      >
        {busy ? "ログイン中…" : "ログイン"}
      </button>
      <div className="relative py-2 text-center text-[12px] text-slate-400">
        <span className="relative z-10 bg-white px-3">または</span>
        <span className="absolute inset-x-0 top-1/2 h-px bg-slate-200" />
      </div>
      <button
        type="button"
        onClick={() => router.push("/dashboard")}
        className={`flex h-14 w-full justify-center bg-white text-[15px] ${BTN_OUTLINE}`}
      >
        SSO（SAML）でログイン
      </button>
    </form>
  );
}
