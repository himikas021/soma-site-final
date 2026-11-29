import Link from "next/link";
import { BTN_PRIMARY, BTN_OUTLINE, BtnDot } from "./buttons";

// Stripe-style one-line pricing summary that leads into the closing CTA.
export default function PricingStrip() {
  return (
    <section className="mx-auto flex max-w-[1280px] flex-col gap-8 px-8 py-16 md:flex-row md:items-end md:justify-between md:px-[52px] lg:px-8">
      <div>
        <h2 className="text-[26px] font-normal tracking-[0.06em] text-slate-900 md:text-[32px]">
          会社が導入して、従業員は無料。
        </h2>
        <p className="mt-3 text-[16px] leading-relaxed tracking-[0.04em] text-[#6b7f99] md:text-[18px]">
          従業員の自己負担はありません。法定外福利厚生費として導入できます。
        </p>
      </div>
      <Link
        href="/pricing"
        className={`inline-flex h-14 shrink-0 self-start px-8 text-[16px] md:self-auto ${BTN_PRIMARY}`}
      >
        <BtnDot />
        料金の詳細はこちら
      </Link>
    </section>
  );
}
