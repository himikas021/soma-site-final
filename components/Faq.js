"use client";
import { RvHeading } from "./Rv";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// FAQ accordion: numbered rows split by hairlines, plus icon that turns into a cross when open.
// Several rows can be open at once. Layout notes are on the Faq component below.
//
// Answers reuse facts already stated elsewhere on the site (PricingStrip: no cost to employees;
// HowToUse: login with company email, body check-in, Oura / Apple Watch, team-level data only;
// ChatWidget: anonymised data). Keep them in sync if those change. Like the rest of the page, the
// answers avoid promising medical results.

export const FOR_YOU_FAQ = [
  {
    q: "本当に会社の福利厚生で使えるのですか？費用はかかりますか？",
    a: [
      "Somaは、会社が導入するウェルビーイング・プログラムです。費用は会社が負担するため、従業員のみなさまの自己負担は0円です。",
    ],
  },
  {
    q: "だれが利用できますか？どうやって始めればいいですか？",
    a: [
      "お勤め先がSomaを導入していれば、その会社の従業員の方が利用できます。",
      "アプリをダウンロードし、会社のメールアドレスでログインするだけで始められます。個人での申し込みは必要ありません。",
    ],
  },
  {
    q: "勤務先がSomaを導入しているか分かりません。利用できますか？",
    a: [
      "まずは人事・総務のご担当者さまにご確認ください。まだ導入されていない場合は、「利用資格を確認」からお問い合わせいただければ、会社への導入をご案内します。",
    ],
  },
  {
    q: "プログラムはどのように進みますか？",
    a: [
      "セッションを始めると、からだのイラストから痛みや違和感のある部分、ととのえたい部分を選びます。選んだ部分に合わせて、音楽とマイクロムーブメントのセッションがはじまります。",
      "セッションの記録は、アプリの中でいつでも振り返ることができます。",
    ],
  },
  {
    q: "どのくらいの時間が必要ですか？",
    a: [
      "1回5〜10分ほどです。始業前や休憩中、寝る前など、ご自分のタイミングで続けられます。",
    ],
  },
  {
    q: "セッションには何が必要ですか？",
    a: [
      "スマートフォンと、少しからだを動かせるスペースがあれば大丈夫です。きついトレーニングではないので、運動着や道具は必要ありません。",
      "Oura RingやApple Watchをお持ちなら、アプリと連携して睡眠や心拍のデータを一緒に記録できます（任意）。",
    ],
  },
  {
    q: "会社に、わたしの個人データは見られますか？",
    a: [
      "いいえ。人事ご担当者さまに共有されるのは、チーム単位で匿名化・集計されたデータのみです。個人が特定される情報が会社に共有されることはありません。",
    ],
  },
  {
    q: "どんな変化が期待できますか？",
    a: [
      "からだの緊張に気づき、ゆるめる習慣が身につくことで、日々のこわばりや気持ちの張りつめがやわらいでいく感覚を目指します。感じ方には個人差があります。",
      "Somaは医療行為・治療を目的としたものではありません。強い痛みや症状が続く場合は、医療機関にご相談ください。",
    ],
  },
];

// Plus that turns into a cross (rotates 45deg) when the row is open, teal like the site's accents.
function PlusX({ open }) {
  return (
    <motion.svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      animate={{ rotate: open ? 45 : 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`mt-[5px] shrink-0 transition-colors md:mt-[7px] ${open ? "text-[#0fa9a6]" : "text-slate-800"}`}
      aria-hidden
    >
      <path d="M12 4v16M4 12h16" />
    </motion.svg>
  );
}

// Row: small mono number | question (answer opens under it, aligned to the question) | plus/cross.
// The question lives inside a <button>, which globals.css sets to text-wrap: nowrap, so the span
// re-enables wrapping; otherwise long questions overflow the screen on phones.
function Item({ item, idx, open, onToggle }) {
  const btnId = `faq-q-${idx}`;
  const panelId = `faq-a-${idx}`;
  const n = String(idx + 1).padStart(2, "0");
  return (
    <li className="border-b border-slate-200">
      <h3>
        <button
          id={btnId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full items-start gap-4 py-6 text-left md:gap-8 md:py-7"
        >
          <span className="w-6 shrink-0 pt-[5px] font-mono text-[11px] tracking-[0.04em] text-slate-400 md:pt-[8px] md:text-[12px]">{n}</span>
          <span className="min-w-0 flex-1 text-[16px] font-medium leading-[1.6] tracking-[0.04em] text-[#164246] [text-wrap:pretty] transition-colors group-hover:text-[#0fa9a6] md:text-[20px]">
            {item.q}
          </span>
          <PlusX open={open} />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={btnId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="max-w-[640px] pb-8 pl-10 pr-2 text-[14px] md:pr-8 leading-[2] tracking-[0.06em] text-slate-600 md:pl-14 md:text-[15px] [&>p+p]:mt-3">
              {item.a.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

// Layout after metic.'s "Frequent questions." section (seen on mobbin.com), on the page's white bg: a big,
// tight heading + short intro on the left (sticky on desktop so it stays beside long answers) and the
// numbered accordion on the right. The first question starts open, as in the reference.
export default function Faq({
  items = FOR_YOU_FAQ,
  title = "よくある\n質問。",
  intro = "Somaを始める前に、よくいただくご質問です。そのほかのことは、右下のチャットからお気軽にどうぞ。",
}) {
  const [open, setOpen] = useState(() => new Set([0]));
  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  return (
    <section className="mx-auto max-w-[1280px] px-8 py-20 md:px-[52px] lg:px-8 md:py-28">
      <div>
        <div className="flex flex-col gap-10 md:flex-row md:gap-16">
          <div className="md:w-[34%] md:shrink-0">
            <div className="md:sticky md:top-32">
              <RvHeading as="h2" text={title} className="text-[40px] font-bold leading-[1.15] tracking-[-0.01em] text-[#164246] md:text-[56px]" />
              <p className="mt-6 max-w-[340px] text-[15px] leading-[1.9] tracking-[0.06em] text-slate-500 md:text-[17px]">{intro}</p>
            </div>
          </div>
          <ul className="flex-1 border-t border-slate-200">
            {items.map((item, i) => (
              <Item key={item.q} item={item} idx={i} open={open.has(i)} onToggle={() => toggle(i)} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
