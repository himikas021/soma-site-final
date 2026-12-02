import Hero from "@/components/Hero";
import Rv from "@/components/Rv";
import Placeholder from "@/components/Placeholder";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "健康コラム",
  description: "はたらく人のこころとからだに役立つ、セルフケアのヒントをお届けします。",
  path: "/resources/articles",
});

// Health articles index. Placeholder articles (titles / summaries) until real posts exist.
const ARTICLES = [
  { tag: "自律神経", t: "3分でできる、肩と首のマイクロムーブメント", d: "デスクワークでこわばった肩と首を、座ったままやさしくほぐす方法をご紹介します。" },
  { tag: "睡眠", t: "眠りの質を整える、夜のちいさな習慣", d: "寝る前の過ごし方を少し変えるだけで、翌朝のからだの軽さが変わります。" },
  { tag: "メンタルヘルス", t: "「なんとなく不調」に気づくためのセルフチェック", d: "言葉にしにくい違和感を、からだの感覚から読み解くヒント。" },
  { tag: "プレゼンティーズム", t: "見えない損失「プレゼンティーズム」とは", d: "出社していても力を発揮できない状態が、組織にもたらす影響を解説します。" },
  { tag: "職場づくり", t: "「休んでいい」と言える職場をつくるには", d: "安心してケアの時間をとれるチームに共通する、3つのポイント。" },
  { tag: "ウェアラブル", t: "心拍と睡眠データから、自分のリズムを知る", d: "Oura RingやApple Watchのデータを、日々のセルフケアに活かす方法。" },
];

export default function Articles() {
  return (
    <>
      <Hero eyebrow="リソース" lines={["健康コラム"]} sub="はたらく人のこころとからだに役立つ、セルフケアのヒントをお届けします。" />
      <section className="mx-auto max-w-[1280px] px-3 py-24">
        <div className="grid gap-6 md:grid-cols-3">
          {ARTICLES.map((a, i) => (
            <Rv key={a.t} type="fade" delay={0.08 * (i % 3)}>
              <article className="flex h-full flex-col overflow-hidden rounded-[24px] bg-white shadow-soft ring-1 ring-slate-900/[0.05]">
                <Placeholder label="記事サムネイル" ratio="aspect-[16/10]" className="!rounded-none ring-0" />
                <div className="flex flex-1 flex-col px-5 py-8 md:px-7">
                  <span className="w-fit rounded-full bg-soma-mist px-3 py-1 text-[12px] font-semibold tracking-[0.08em] text-[#10bdd4] ring-1 ring-[#1ECDCA]/30">{a.tag}</span>
                  <h2 className="mt-4 text-[17px] font-semibold leading-[1.7] tracking-[0.06em] text-slate-900">{a.t}</h2>
                  <p className="mt-3 text-[14px] leading-[1.9] tracking-[0.04em] text-slate-600">{a.d}</p>
                  <p className="mt-auto pt-6 text-[12px] tracking-[0.12em] text-slate-400">近日公開</p>
                </div>
              </article>
            </Rv>
          ))}
        </div>
      </section>
    </>
  );
}
