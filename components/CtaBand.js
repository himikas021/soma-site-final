import Link from "next/link";

export default function CtaBand() {
  return (
    <section className="mx-auto max-w-[1180px] px-6 pb-32 md:px-16">
      <div className="relative overflow-hidden rounded-[24px] bg-white px-10 py-20 text-center shadow-soft">
        <div className="tile-bg tile-arc absolute inset-0 opacity-60" aria-hidden />
        <h2 className="relative text-[26px] font-normal leading-relaxed tracking-[0.08em] text-slate-900 md:text-[36px]">
          見えない疲労に、しなやかな余白を。
        </h2>
        <div className="relative mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/demo" className="rounded-md bg-soma-blue px-8 py-4 text-[16px] font-semibold text-white hover:brightness-110">デモを依頼 ›</Link>
          <Link href="/pricing" className="rounded-md bg-white px-8 py-4 text-[16px] font-semibold text-soma-blue ring-1 ring-slate-900/10 hover:bg-slate-50">料金体系を見る</Link>
        </div>
      </div>
    </section>
  );
}
