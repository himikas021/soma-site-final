import Hero from "@/components/Hero";
import Rv from "@/components/Rv";

export const metadata = { title: "お知らせ | Soma" };

// News / announcements list. Placeholder entries; replace with real announcements.
const NEWS = [
  { date: "2026.11.20", tag: "お知らせ", t: "Somaのウェブサイトをリニューアルしました" },
  { date: "2026.11.10", tag: "アップデート", t: "Oura Ring・Apple Watchとの連携機能を追加しました" },
  { date: "2026.10.28", tag: "アップデート", t: "「からだのチェックイン」機能をリリースしました" },
  { date: "2026.10.15", tag: "イベント", t: "人事ご担当者さま向けオンラインセミナーを開催します" },
  { date: "2026.10.01", tag: "お知らせ", t: "法定外福利厚生費としての導入に関するご案内を公開しました" },
];

export default function News() {
  return (
    <>
      <Hero eyebrow="リソース" lines={["お知らせ"]} sub="Somaからの最新情報やアップデートをお届けします。" />
      <section className="mx-auto max-w-[1180px] px-3 py-24">
        <Rv type="fade">
          <ul className="overflow-hidden rounded-[24px] bg-white shadow-soft ring-1 ring-slate-900/[0.05]">
            {NEWS.map((n, i) => (
              <li key={n.t} className={i ? "border-t border-slate-900/[0.06]" : ""}>
                <div className="flex flex-col gap-3 px-5 py-7 md:flex-row md:items-center md:gap-8 md:px-10">
                  <div className="flex items-center gap-4">
                    <time className="w-[92px] text-[14px] tracking-[0.08em] text-slate-500">{n.date}</time>
                    <span className="w-[112px] whitespace-nowrap rounded-full bg-soma-mist px-3 py-1 text-center text-[12px] font-semibold tracking-[0.08em] text-[#10bdd4] ring-1 ring-[#1ECDCA]/30">{n.tag}</span>
                  </div>
                  <p className="text-[15px] leading-[1.8] tracking-[0.06em] text-slate-800">{n.t}</p>
                </div>
              </li>
            ))}
          </ul>
        </Rv>
      </section>
    </>
  );
}
