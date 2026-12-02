import Rv from "@/components/Rv";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import Marquee from "@/components/Marquee";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "お知らせ",
  description: "Somaからのお知らせ。サービスの最新情報やイベント・セミナーのご案内を掲載しています。",
  path: "/resources/news",
});

// News / announcements (layout modelled on linknavi.fukushima.jp): an endless "PICK UP" card row
// (thumbnail + boxed English tag + title), then a 3-column grid of cards (framed image, date + tag,
// title, summary, hashtag pill). Placeholder announcements with images in public/img/news.
// No detail pages exist yet, so nothing here links anywhere (the pill is a category label).
const NEWS = [
  {
    date: "2026.11.20",
    tag: "お知らせ",
    en: "NEWS",
    t: "Somaのウェブサイトをリニューアルしました",
    img: "/img/news/renewal.webp", fit: "cover", pos: "50% 50%",
    d: "Somaの考え方や機能が、よりわかりやすく伝わるデザインに生まれ変わりました。",
  },
  {
    date: "2026.11.10",
    tag: "アップデート",
    en: "UPDATE",
    t: "Oura Ring・Apple Watchとの連携機能を追加しました",
    img: "/img/news/wearable.webp", fit: "cover", pos: "55% 45%",
    d: "ウェアラブルデバイスのデータを、日々のセルフケアに活かせるようになりました。",
  },
  {
    date: "2026.10.28",
    tag: "アップデート",
    en: "UPDATE",
    t: "「からだのチェックイン」機能をリリースしました",
    img: "/img/news/checkin.webp", fit: "contain", pos: "50% 50%",
    d: "からだの部位をタップして、いまの感覚を記録できる新しい機能です。",
  },
  {
    date: "2026.10.15",
    tag: "イベント",
    en: "EVENT",
    t: "人事ご担当者さま向けオンラインセミナーを開催します",
    img: "/img/news/seminar.webp", fit: "cover", pos: "50% 40%",
    d: "プレゼンティーズム対策とソマティック・ケアについて、事例を交えてご紹介します。",
  },
  {
    date: "2026.10.01",
    tag: "お知らせ",
    en: "NEWS",
    t: "法定外福利厚生費としての導入に関するご案内を公開しました",
    img: "/img/news/about.webp", fit: "cover", pos: "0% 50%",
    d: "Somaを法定外福利厚生費として導入する際の手続きやポイントをまとめました。",
  },
];

// News image: photos fill the frame (cover); the check-in illustration (white background) sits whole on white (contain).
function NewsImage({ img, fit, pos, sizes, className = "" }) {
  return (
    <div className={`relative overflow-hidden ${fit === "contain" ? "bg-white ring-1 ring-slate-900/[0.04]" : ""} ${className}`}>
      <Image src={img} alt="" fill sizes={sizes} className={fit === "contain" ? "object-contain p-3" : "object-cover"} style={{ objectPosition: pos }} />
    </div>
  );
}

function PickupCard({ en, date, t, img, fit, pos }) {
  return (
    <article className="flex w-[340px] flex-none items-center gap-5 rounded-[20px] bg-white p-4 shadow-soft ring-1 ring-slate-900/[0.05] md:w-[540px]">
      <NewsImage img={img} fit={fit} pos={pos} sizes="230px" className="hidden aspect-[4/3] w-[42%] flex-none rounded-[20px] md:block" />
      <div className="min-w-0 py-2 pr-2">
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
      {/* PICK UP: endless horizontal scroll (full-bleed). No hero: top padding clears the floating
          header, and this heading is the page's h1. */}
      <section className="pt-36 md:pt-44">
        <div className="mx-auto max-w-[1280px] px-3">
          <SectionHeading as="h1" eyebrow="お知らせ" title="PICK UP" />
        </div>
        <Rv type="fade" delay={0.1} className="mt-10 md:mt-14">
          <Marquee duration={60} className="py-6">
            {NEWS.map((n) => <PickupCard key={n.t} {...n} />)}
          </Marquee>
        </Rv>
      </section>

      {/* All news: 3-column cards */}
      <section className="mx-auto max-w-[1280px] px-3 pb-24 pt-24">
        <SectionHeading eyebrow="すべてのお知らせ" title="NEWS" />
        <div className="mt-10 grid gap-6 md:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {NEWS.map((n, i) => (
            <Rv key={n.t} type="fade" delay={0.08 * (i % 3)} className="h-full">
              <article className="flex h-full flex-col rounded-[24px] bg-white p-5 shadow-soft ring-1 ring-slate-900/[0.05] md:p-6">
                {/* Framed image, like the site screenshots on linknavi */}
                <div className="rounded-[16px] bg-white p-1.5 shadow-[0_10px_30px_-12px_rgba(31,42,55,0.18)] ring-1 ring-slate-900/[0.06]">
                  <NewsImage img={n.img} fit={n.fit} pos={n.pos} sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw" className="aspect-[16/10] rounded-[12px]" />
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
