import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import gradient from "@/public/img/soma-gradient.jpg";

// Stripe-style band: copy on the white left, a short employee ↔ Soma exchange floating on the gradient right.
export default function StoryBand() {
  return (
    <section id="story" className="scroll-mt-0 border-y border-slate-900/[0.06] bg-white">
      <div className="mx-auto max-w-[1180px] border-x border-slate-900/[0.06] px-6 py-16 md:px-16">
        <Reveal>
          <div className="relative min-h-[460px] overflow-hidden rounded-[24px] ring-1 ring-slate-900/[0.06] md:min-h-[520px]">
            <Image
              src={gradient}
              alt=""
              fill
              placeholder="blur"
              sizes="(min-width: 1180px) 1050px, 100vw"
              className="object-cover object-right"
            />
            {/* White wash on the left so the copy sits on white, colour blooms to the right (as on Stripe) */}
            <div
              aria-hidden
              className="absolute inset-0 bg-[linear-gradient(100deg,#fff_0%,#fff_22%,rgba(255,255,255,0.6)_40%,rgba(255,255,255,0)_58%)] max-md:bg-[linear-gradient(180deg,#fff_0%,#fff_38%,rgba(255,255,255,0)_70%)]"
            />

            <div className="relative grid h-full gap-12 p-8 md:grid-cols-[3fr_2fr] md:p-12">
              <div className="max-w-[640px]">
                <h2 className="text-[24px] font-normal leading-[1.6] tracking-[0.06em] text-slate-900 md:text-[30px]">
                  休むことに、許可はいらない。
                  <span className="text-[#6b7f99]">
                    毎日5分、からだを動かすだけ。ソマは、はたらく人が自分をいたわる時間を、会社といっしょに届けます。
                  </span>
                </h2>
                <Link
                  href="/concept"
                  className="mt-10 inline-block rounded-md bg-white/80 px-7 py-4 text-[15px] font-semibold text-soma-blue ring-1 ring-soma-blue/30 backdrop-blur transition hover:bg-white"
                >
                  ソマのストーリーを読む ›
                </Link>
              </div>

              <div className="flex flex-col justify-center gap-4 self-end pb-2 md:self-center md:pt-24">
                <Reveal delay={0.3} className="max-w-[340px] self-end">
                  <p className="rounded-xl bg-[#0d1b2a] px-5 py-4 text-[15px] leading-relaxed text-white shadow-[0_16px_40px_-16px_rgba(13,27,42,0.6)]">
                    今日はなんだか、肩が重くて集中できない。
                  </p>
                </Reveal>
                <Reveal delay={0.7} className="max-w-[360px] md:mr-12 md:self-end">
                  <p className="rounded-xl bg-white px-5 py-4 text-[15px] leading-relaxed text-slate-700 shadow-[0_16px_40px_-16px_rgba(31,42,55,0.25)]">
                    5分だけ、からだをほどきましょう。呼吸に合わせて、肩をゆっくり回すところから。
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
