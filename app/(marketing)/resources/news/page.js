import Hero from "@/components/Hero";
import Rv from "@/components/Rv";
import Placeholder from "@/components/Placeholder";
import SectionHeading from "@/components/SectionHeading";
import Marquee from "@/components/Marquee";

export const metadata = { title: "お知らせ | Soma" };

// News / announcements (layout modelled on linknavi.fukushima.jp): an endless "PICK UP" card row
// (thumbnail + boxed English tag + title), then a 3-column grid of cards (framed image, date + tag,
// title, summary, hashtag pill). Placeholder entries and images; replace with real announcements.
// No detail pages exist yet, so nothing here links anywhere (the pill is a category label).
const NEWS = [
  {
    date: "2026.11.20",
    tag: "お知らせ",
    en: "NEWS",
    t: "Somaのウェブサイトをリニューアルしました",
    d: "Somaの考え方や機能が、よりわかりやすく伝わるデザインに生まれ変わりました。",
  },
  {
    date: "2026.11.10",
    tag: "アップデート",
    en: "UPDATE",
    t: "Oura Ring・Apple Watchとの連携機能を追加しました",
    d: "ウェアラブルデバイスのデータを、日々のセルフケアに活かせるようになりました。",
  },
  {
    date: "2026.10.28",
    tag: "アップデート",
    en: "UPDATE",
    t: "「からだのチェックイン」機能をリリースしました",
    d: "からだの部位をタップして、いまの感覚を記録できる新しい機能です。",
  },
  {
    date: "2026.10.15",
    tag: "イベント",
    en: "EVENT",
    t: "人事ご担当者さま向けオンラインセミナーを開催します",
    d: "プレゼンティーズム対策とソマティック・ケアについて、事例を交えてご紹介します。",
  },
  {
    date: "2026.10.01",
    tag: "お知らせ",
    en: "NEWS",
    t: "法定外福利厚生費としての導入に関するご案内を公開しました",
    d: "Somaを法定外福利厚生費として導入する際の手続きやポイントをまとめました。",
  },
];

function PickupCard({ en, date, t }) {
  return (
    <article className="flex w-[340px] flex-none items-center gap-5 rounded-[20px] bg-white p-4 shadow-soft ring-1 ring-slate-900/[0.05] md:w-[540px]">
      <Placeholder label="Image Placeholder" ratio="aspect-[4/3]" className="hidden w-[42%] flex-none md:block" />
      <div className="py-2 pr-2">
        <div className="flex items-center gap-3">
          <span className="inline-block rounded-[6px] px-2.5 py-0.5 text-[12px] font-semibold tracking-[0.14em] text-slate-700 ring-1 ring-slate-300">{en}</span>
          <time className="text-[12px] tracking-[0.08em] text-slate-400">{date}</time>
        </div>
        <p className="mt-3 text-[15px] font-semibold leading-[1.75] tracking-[0.05em] text-slate-900">{t}</p>
      </div>
    </article>
  );
}

export default function News() {
  return (
    <>
      <Hero eyebrow="リソース" lines={["お知らせ"]} sub="Somaからの最新情報やアップデートをお届けします。" />

      {/* PICK UP: endless horizontal scroll (full-bleed) */}
      <section className="pt-24">
        <div className="mx-auto max-w-[1180px] px-3">
          <SectionHeading eyebrow="注目のお知らせ" title="PICK UP" />
        </div>
        <Rv type="fade" delay={0.1} className="mt-10 md:mt-14">
          <Marquee duration={60} className="py-6">
            {NEWS.map((n) => <PickupCard key={n.t} {...n} />)}
          </Marquee>
        </Rv>
      </section>

      {/* All news: 3-column cards */}
      <section className="mx-auto max-w-[1180px] px-3 pb-24 pt-24">
        <SectionHeading eyebrow="すべてのお知らせ" title="NEWS" />
        <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {NEWS.map((n, i) => (
            <Rv key={n.t} type="fade" delay={0.08 * (i % 3)} className="h-full">
              <article className="flex h-full flex-col rounded-[24px] bg-white p-5 shadow-soft ring-1 ring-slate-900/[0.05] md:p-6">
                {/* Framed image, like the site screenshots on linknavi */}
                <div className="rounded-[16px] bg-white p-1.5 shadow-[0_10px_30px_-12px_rgba(31,42,55,0.18)] ring-1 ring-slate-900/[0.06]">
                  <Placeholder label="Image Placeholder" ratio="aspect-[16/10]" className="!rounded-[12px] ring-0" />
                </div>
                <div className="flex flex-1 flex-col px-1 pt-7 md:px-2">
                  <div className="flex items-center gap-3">
                    <time className="text-[13px] tracking-[0.08em] text-slate-500">{n.date}</time>
                    <span className="rounded-full bg-soma-mist px-3 py-0.5 text-[12px] font-semibold tracking-[0.08em] text-[#10bdd4] ring-1 ring-[#1ECDCA]/30">{n.tag}</span>
                  </div>
                  <h2 className="mt-4 text-[18px] font-semibold leading-[1.7] tracking-[0.06em] text-slate-900">{n.t}</h2>
                  <p className="mt-3 text-[14px] leading-[2] tracking-[0.04em] text-slate-600">{n.d}</p>
                  <div className="mt-auto flex justify-center pt-8">
                    <span className="inline-flex h-12 items-center rounded-full px-7 text-[14px] font-semibold tracking-[0.06em] text-slate-700 ring-1 ring-slate-300">
                      #{n.tag}
                    </span>
                  </div>
                </div>
              </article>
            </Rv>
          ))}
        </div>
      </section>
    </>
  );
}
