import Link from "next/link";
import Orbs from "@/components/Orbs";
import LoginForm from "@/components/LoginForm";

export const metadata = {
  title: { absolute: "管理者ログイン | Soma HR" },
  robots: { index: false, follow: false },
};

export default function Login() {
  return (
    <main className="relative flex min-h-screen flex-col">
      <Orbs />
      <header className="mx-auto flex h-24 w-full max-w-[1280px] items-center justify-between px-8 md:px-[52px] lg:px-8">
        {/* Same logo lockup as the site navbar (mascot blob | wordmark), without the pill */}
        <Link href="/" aria-label="Soma ホーム" className="flex items-center gap-3 sm:gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/soma-blob.svg" alt="" width="52" height="45" className="h-9 w-auto sm:h-[45px]" />
          <span aria-hidden className="h-7 w-px bg-slate-900/10 sm:h-8" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/soma-wordmark.svg" alt="Soma" width="88" height="27" className="h-[22px] w-auto sm:h-[27px]" />
        </Link>
        <Link href="/demo" className="text-[14px] font-semibold text-soma-blue">デモを依頼 ›</Link>
      </header>
      <section className="flex flex-1 items-center justify-center px-6 pb-24">
        <div className="fade-up w-full max-w-[460px] rounded-[24px] bg-white p-10 shadow-soft md:p-12">
          <p className="text-[13px] font-semibold tracking-[0.2em] text-soma-teal">SOMA HR</p>
          <h1 className="mt-3 text-[28px] tracking-[0.04em] text-slate-900">管理者ログイン</h1>
          <p className="mt-3 text-[14px] leading-relaxed text-slate-500">
            組織全体のウェルビーイング指標を確認できます。個人を特定できる情報は表示されません。
          </p>
          <div className="mt-10"><LoginForm /></div>
        </div>
      </section>
      <p className="pb-8 text-center text-[12px] tracking-widest text-slate-400">© Soma</p>
    </main>
  );
}
