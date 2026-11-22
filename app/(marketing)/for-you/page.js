import Image from "next/image";
import Link from "next/link";
import Rv, { Lines } from "@/components/Rv";
import { BtnDot } from "@/components/buttons";

export const metadata = { title: "あなたへ | Soma" };

// "For You" (employee page), laid out like yamatoen.or.jp: lots of air, large, calm Japanese copy
// that fades up line by line, rows that alternate text / illustration, soft organic shapes, and a
// wave that rolls into a closing band. Palette: mist #F5FBFC, teal #1ECDCA / #62C9C8, sky #67C1E3,
// blue #407FEB, yellow #FAFF77.
//
// Five parts explain how somatic care helps: 01 stress & trauma, 02 sleep, 03-05 shoulder / chest /
// back. Copy is deliberately simple and avoids promising medical treatment (see the note at the
// bottom of the page); have it checked before launch.

const PARTS = [
  {
    n: "01",
    tags: ["トラウマ", "慢性的なストレス", "言葉にできない気持ち"],
    title: "からだに残った\n緊張を、ほどく。",
    lines: [
      "つらい出来事や、続くストレス。からだは、そのときの緊張を覚えたままになることがあります。",
      "ソマティック・ケアは、ゆっくりとした動きで、張りつめた神経を落ち着かせ、たまった緊張を少しずつ手放していくケアです。",
      "うまく言葉にできない気持ちにも、からだから、そっと向き合えます。",
    ],
    art: "stress",
  },
  {
    n: "02",
    tags: ["寝つけない", "夜中に目が覚める"],
    title: "ぐっすり眠れる\n夜のために。",
    lines: [
      "頭もからだも休まらず、眠れない夜はありませんか。",
      "深くリラックスすると、神経が「休むモード」に切りかわります。",
      "眠りの質をととのえ、すっきりとした朝へつなげます。",
    ],
    art: "sleep",
  },
  {
    n: "03",
    tags: ["肩こり"],
    title: "重たい肩を、\nふっと軽く。",
    lines: [
      "長いデスクワークやスマホで、肩はこわばりがちです。",
      "小さな動きをくり返して、肩まわりの緊張をゆるめます。",
    ],
    art: "肩",
  },
  {
    n: "04",
    tags: ["胸のつかえ"],
    title: "ぎゅっとした胸に、\n深い呼吸を。",
    lines: [
      "不安や緊張が続くと、胸がぎゅっと苦しく感じることがあります。",
      "呼吸とやさしい動きで胸まわりをひらき、楽に息ができるように。",
    ],
    art: "胸",
  },
  {
    n: "05",
    tags: ["腰痛"],
    title: "がんばる腰を、\nやさしくいたわる。",
    lines: [
      "座りっぱなしの毎日は、知らないうちに腰へ負担をかけています。",
      "からだの声を聞きながら、腰まわりをじっくりほぐします。",
    ],
    art: "腰",
  },
];

// Small yellow four-point star (twinkles via CSS).
function Star({ className, style }) {
  return (
    <svg viewBox="0 0 24 24" className={`fy-twinkle absolute ${className}`} style={style} aria-hidden>
      <path d="M12 0c.9 6.6 4.4 10.4 12 12-7.6 1.6-11.1 5.4-12 12-.9-6.6-4.4-10.4-12-12C7.6 10.4 11.1 6.6 12 0Z" fill="#FAFF77" stroke="#3D5864" strokeWidth="1" />
    </svg>
  );
}

function Art({ kind }) {
  if (kind === "stress") {
    return (
      <div className="relative mx-auto w-full max-w-[420px] py-4">
        <span aria-hidden className="fy-blob absolute inset-x-[2%] bottom-[2%] top-[30%] bg-gradient-to-br from-[#FAFF77]/60 via-[#8FE3D6]/50 to-[#67C1E3]/40" />
        <Image
          src="/img/foryou-01.png"
          alt="腕を組んで、瞑想するSomaのキャラクターを見下ろす人のイラスト"
          width={1060}
          height={1370}
          className="fy-breathe relative h-auto w-full"
          sizes="(min-width: 768px) 420px, 90vw"
        />
      </div>
    );
  }
  if (kind === "sleep") {
    return (
      <div className="relative mx-auto w-full max-w-[540px] py-6">
        <span aria-hidden className="fy-blob absolute inset-x-[4%] inset-y-[8%] bg-gradient-to-br from-[#67C1E3]/35 via-[#8FE3D6]/45 to-[#FAFF77]/55" />
        <Image src="/img/foryou-sleep.png" alt="Somaのキャラクターに、やさしく布団をかけてあげる人のイラスト" width={1800} height={1230} className="fy-breathe relative h-auto w-full" sizes="(min-width: 768px) 540px, 100vw" />
        <Star className="left-[38%] top-[2%] h-5 w-5" style={{ "--tw": "0s" }} />
        <Star className="right-[4%] top-[18%] h-4 w-4" style={{ "--tw": "1.1s" }} />
        <Star className="right-[22%] top-[0%] h-3 w-3" style={{ "--tw": "2s" }} />
      </div>
    );
  }
  // Pain parts: a soft palette blob with the body part as a large character, and calm ripples.
  return (
    <div className="relative mx-auto grid aspect-square w-[240px] place-items-center md:w-[300px]">
      <span aria-hidden className="fy-ripple absolute inset-[8%] rounded-full border border-[#1ECDCA]/50" />
      <span aria-hidden className="fy-ripple absolute inset-[8%] rounded-full border border-[#1ECDCA]/50" style={{ animationDelay: "2s" }} />
      <span aria-hidden className="fy-blob absolute inset-[12%] bg-gradient-to-br from-[#FAFF77] via-[#8FE3D6] to-[#67C1E3]" />
      <span className="relative text-[88px] font-bold leading-none text-white [text-shadow:0_4px_18px_rgba(30,140,160,0.35)] md:text-[110px]">{kind}</span>
    </div>
  );
}

function Part({ p, i }) {
  const flip = i % 2 === 1; // alternate: text left / art right, then art left / text right
  return (
    <section className="mx-auto max-w-[1180px] px-8 py-20 md:px-[52px] md:py-28">
      <div className={`flex flex-col items-center gap-12 md:flex-row md:gap-20 ${flip ? "md:flex-row-reverse" : ""}`}>
        <div className="w-full md:w-1/2">
          <Rv type="fade">
            <p className="bg-gradient-to-r from-[#1ECDCA] to-[#407FEB] bg-clip-text text-[44px] font-light leading-none tracking-[0.04em] text-transparent md:text-[56px]">{p.n}</p>
          </Rv>
          <Rv type="fade" delay={0.08} className="mt-6 flex flex-wrap gap-2">
            {p.tags.map((t) => (
              <span key={t} className="rounded-full bg-white px-4 py-1.5 text-[13px] tracking-[0.08em] text-slate-700 ring-1 ring-[#1ECDCA]/40">{t}</span>
            ))}
          </Rv>
          <Rv as="h2" type="fade" delay={0.14} className="mt-6 whitespace-pre-line text-[26px] font-medium leading-[1.7] tracking-[0.12em] text-slate-900 md:text-[32px]">
            {p.title}
          </Rv>
          <Rv as="p" type="lines" delay={0.2} className="mt-8 text-[15px] leading-[2.2] tracking-[0.1em] text-slate-600 md:text-[16px] [&_.ln+.ln]:mt-4">
            <Lines lines={p.lines} />
          </Rv>
        </div>
        <Rv type="fade" delay={0.1} className="w-full md:w-1/2">
          <Art kind={p.art} />
        </Rv>
      </div>
    </section>
  );
}

export default function ForYou() {
  return (
    <div className="overflow-hidden bg-soma-mist">
      {/* Opening: large, airy lines (yamatoen's first screen), with the mascot waving. */}
      <section className="mx-auto max-w-[1180px] px-8 pb-16 pt-[168px] md:px-[52px] md:pb-24 md:pt-[220px]">
        <div className="flex flex-col gap-16 md:flex-row md:items-center md:justify-between">
          <Rv as="h1" type="lines" className="text-[24px] font-medium leading-[2.3] tracking-[0.16em] text-slate-900 md:text-[34px]">
            <Lines lines={["はたらく毎日のなかで、", "からだが、こわばることがある。", "眠れない夜も、", "なかなか消えない痛みもある。"]} />
          </Rv>
          <div className="relative mx-auto w-[150px] flex-none md:mx-0 md:mr-[6%] md:w-[190px]">
            <span aria-hidden className="fy-blob absolute -inset-6 bg-gradient-to-br from-[#FAFF77]/70 to-[#8FE3D6]/60" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/mascot-wave.svg" alt="手をふるSomaのキャラクター" className="fy-float relative w-full" />
          </div>
        </div>
        <Rv as="p" type="lines" delay={0.3} className="mt-20 text-[18px] leading-[2.3] tracking-[0.14em] text-slate-700 md:ml-[42%] md:mt-24 md:text-[22px]">
          <Lines lines={["そんなとき、Somaは", "「からだ」から、あなたをととのえます。", "ソマティック・ケアが届ける、5つのやさしさ。"]} />
        </Rv>
      </section>

      {PARTS.map((p, i) => (
        <Part key={p.n} p={p} i={i} />
      ))}

      {/* Wave into the closing band (yamatoen's rolling green hill, in Soma teal). */}
      <div className="relative mt-10">
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="block h-[90px] w-full md:h-[160px]" aria-hidden>
          <defs>
            <linearGradient id="fyWave" x1="0" x2="1">
              <stop offset="0" stopColor="#1ECDCA" />
              <stop offset="0.6" stopColor="#67C1E3" />
              <stop offset="1" stopColor="#62C9C8" />
            </linearGradient>
          </defs>
          <path d="M0 70 C 240 10, 460 10, 720 90 S 1200 150, 1440 40 V160 H0 Z" fill="url(#fyWave)" />
        </svg>
        <div className="bg-gradient-to-r from-[#1ECDCA] via-[#67C1E3] to-[#62C9C8] pb-24 pt-6 text-white md:pb-32">
          <div className="mx-auto max-w-[1180px] px-8 text-center md:px-[52px]">
            <Rv as="h2" type="fade" className="text-[26px] font-medium leading-[1.8] tracking-[0.14em] md:text-[34px]">
              まずは、1日3分から。
            </Rv>
            <Rv as="p" type="fade" delay={0.1} className="mt-4 text-[15px] leading-[2.1] tracking-[0.1em] text-white/90 md:text-[16px]">
              Somaは、あなたの会社が届ける福利厚生プログラムです。
            </Rv>
            <Rv type="fade" delay={0.2} className="mt-10 flex justify-center">
              <Link href="/demo" className="inline-flex h-14 items-center gap-2 rounded-full bg-white px-8 text-[17px] font-semibold text-[#1a9e9b] shadow-[0_10px_24px_-10px_rgba(13,60,80,0.45)] transition hover:brightness-105 active:scale-[0.98]"><BtnDot />利用資格を確認</Link>
            </Rv>
            <p className="mx-auto mt-14 max-w-[640px] text-[12px] leading-[2] tracking-[0.06em] text-white/80">
              ※Somaは医療行為・治療を目的としたものではありません。強い痛みや症状が続く場合、特に胸の痛みがある場合は、医療機関にご相談ください。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
