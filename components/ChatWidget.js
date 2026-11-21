"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// Front-end only: replies are canned. Wire `send` to a real inbox (Intercom, HubSpot, etc.) before launch.
const QUICK = [
  { q: "料金について知りたい", a: "従業員数に応じたプランをご用意しています。法定外福利厚生費として導入でき、PayPayポイント還元にも対応しています。", link: { href: "/pricing", label: "料金体系を見る" } },
  { q: "デモを依頼したい", a: "ありがとうございます。フォームから2分ほどでお申し込みいただけます。担当者より2営業日以内にご連絡します。", link: { href: "/demo", label: "デモを依頼する" } },
  { q: "従業員の個人データは見えますか？", a: "いいえ。管理画面に表示されるのは匿名化・集計済みの指標のみで、個人を特定できる情報は表示されません。" },
  { q: "導入までの期間は？", a: "最短2週間でご利用を開始いただけます。詳細は担当者よりご案内いたします。" },
];
const FALLBACK = "メッセージありがとうございます。担当者が確認のうえ、営業時間内（平日10:00〜18:00）にご連絡いたします。";

export default function ChatWidget() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  // Back-to-top icon: appears once the page has been scrolled a bit.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [msgs, setMsgs] = useState([
    { from: "soma", text: "こんにちは、ソマAIです。Somaの使い方や導入、料金について、なんでも聞いてくださいね。" },
  ]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [msgs, typing, reduce]);

  const send = (text, reply) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { from: "me", text }]);
    setDraft("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "soma", text: reply?.a ?? FALLBACK, link: reply?.link }]);
    }, 900);
  };

  const asked = new Set(msgs.filter((m) => m.from === "me").map((m) => m.text));

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end gap-3 md:bottom-6 md:right-6">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="ソマAIとのチャット"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "bottom right" }}
            className="flex h-[min(460px,calc(100vh-140px))] w-[min(340px,calc(100vw-40px))] flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_24px_60px_-12px_rgba(13,27,42,0.35)] ring-1 ring-slate-900/5"
          >
            <header className="flex items-center justify-between bg-gradient-to-r from-[#1ECDCA] to-[#3FB0D9] px-4 py-3 text-white">
              <div className="flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white/90"><img src="/img/soma-ai.svg" alt="" className="h-[26px] w-[25px]" /></span>
                <div>
                  <p className="text-[15px] font-semibold tracking-[0.04em]">ソマAI</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-white/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-soma-yellow" /> なんでも聞いてください
                  </p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} aria-label="閉じる" className="rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 3l10 10M13 3L3 13" /></svg>
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-soma-mist px-4 py-5">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed ${
                    m.from === "me" ? "rounded-br-md bg-[#1ECDCA] text-white" : "rounded-bl-md bg-white text-slate-700 shadow-sm"
                  }`}>
                    {m.text}
                    {m.link && (
                      <Link href={m.link.href} onClick={() => setOpen(false)} className="mt-2 block font-semibold text-[#10bdd4]">
                        {m.link.label} ›
                      </Link>
                    )}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-sm w-fit" aria-label="入力中">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${d * 0.15}s` }} />
                  ))}
                </div>
              )}
              {!typing && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {QUICK.filter((r) => !asked.has(r.q)).map((r) => (
                    <button key={r.q} onClick={() => send(r.q, r)} className="rounded-full bg-white px-3.5 py-2 text-[13px] text-[#10bdd4] ring-1 ring-[#1ECDCA]/40 transition hover:bg-[#1ECDCA] hover:text-white">
                      {r.q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={(e) => { e.preventDefault(); send(draft); }} className="flex items-center gap-2 border-t border-slate-100 p-3">
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="ソマAIに質問する…"
                aria-label="メッセージ"
                className="flex-1 rounded-full bg-slate-50 px-4 py-2.5 text-[14px] outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-[#1ECDCA]/40"
              />
              <button disabled={!draft.trim()} aria-label="送信" className="grid h-10 w-10 place-items-center rounded-full bg-[#1ECDCA] text-white transition hover:brightness-110 disabled:opacity-40">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M2 8l12-6-4 12-2-5-6-1z" /></svg>
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Back to top (icon only), right above the chat button */}
      <button
        type="button"
        aria-label="ページの先頭へ戻る"
        title="ページの先頭へ"
        tabIndex={scrolled ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
        className={`grid h-12 w-12 place-items-center rounded-full bg-white text-[#10bdd4] shadow-[0_10px_30px_-10px_rgba(13,27,42,0.35)] ring-1 ring-slate-900/[0.06] transition-all duration-300 hover:bg-[#10bdd4] hover:text-white ${
          scrolled ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>

      {/* Soma AI launcher (the character icon); opens / closes the chat pop-up */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "チャットを閉じる" : "ソマAIに質問する"}
        title="ソマAIに質問する"
        className="group relative grid h-[84px] w-[84px] place-items-center rounded-full border border-white/70 bg-white/25 shadow-[0_12px_32px_-8px_rgba(13,27,42,0.28),inset_0_1px_1px_rgba(255,255,255,0.9),inset_0_-8px_16px_rgba(30,205,202,0.12)] backdrop-blur-xl backdrop-saturate-150 transition-transform duration-300 hover:scale-105 active:scale-95"
      >
        {/* Glassmorphism ring around the icon: translucent white, blurred backdrop, glossy edge */}
        <span aria-hidden className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(145deg,rgba(255,255,255,0.65)_0%,rgba(255,255,255,0.08)_45%,rgba(30,205,202,0.18)_100%)]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/soma-ai.svg" alt="" className="relative h-[46px] w-[44px] object-contain drop-shadow-[0_4px_6px_rgba(13,27,42,0.12)]" />
        {open && (
          <span aria-hidden className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-slate-800 text-white shadow">
            <svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M3 3l10 10M13 3L3 13" /></svg>
          </span>
        )}
      </button>
    </div>
  );
}
