import Link from "next/link";
import Header from "@/components/Header";
import ChatWidget from "@/components/ChatWidget";

export default function MarketingLayout({ children }) {
  return (
    <>
      <div className="relative z-30 bg-[#0d1b2a] px-6 py-3 text-center text-[14px] text-white/90">
        法定外福利厚生費として導入可能。利用実績に応じたPayPayポイント還元に対応。
        <Link href="/pricing" className="ml-2 font-semibold text-white">詳細を表示 ›</Link>
      </div>
      {/* Zero-height sticky rail: header floats over content so the glass blurs what scrolls beneath */}
      <div className="sticky top-0 z-50 h-0">
        <Header />
      </div>
      <main className="bg-soma-mist">{children}</main>
      <footer className="border-t border-slate-900/[0.06] bg-white">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-8 px-6 py-16 md:flex-row md:items-start md:justify-between md:px-16">
          <div>
            <p className="text-[22px] font-semibold tracking-[0.06em] text-slate-900">Soma</p>
            <p className="mt-3 text-[13px] text-slate-500">暖かく、折れない心へ。</p>
          </div>
          <nav className="grid grid-cols-2 gap-x-10 gap-y-3 text-[14px] text-slate-600 md:grid-cols-3 md:gap-x-16">
            <Link href="/concept" className="hover:text-soma-blue">コンセプト</Link>
            <Link href="/features" className="hover:text-soma-blue">機能</Link>
            <Link href="/pricing" className="hover:text-soma-blue">料金体系</Link>
            <Link href="/demo" className="hover:text-soma-blue">デモを依頼</Link>
            <Link href="/login" className="hover:text-soma-blue">管理者ログイン</Link>
          </nav>
        </div>
        <p className="pb-10 text-center text-[12px] tracking-widest text-slate-400">© Soma</p>
      </footer>
      <ChatWidget />
    </>
  );
}
