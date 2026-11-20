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
  const [msgs, setMsgs] = useState([
    { from: "soma", text: "こんにちは。Somaチームです。導入や料金について、お気軽にご質問ください。" },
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
            aria-label="Somaチームとのチャット"
            initial={reduce ? false : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "bottom right" }}
            className="flex h-[min(540px,calc(100vh-120px))] w-[min(380px,calc(100vw-40px))] flex-col overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-12px_rgba(13,27,42,0.35)] ring-1 ring-slate-900/5"
          >
            <header className="flex items-center justify-between bg-[#0d1b2a] px-5 py-4 text-white">
              <div>
                <p className="text-[15px] font-semibold tracking-[0.04em]">Soma チーム</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-white/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-soma-teal" /> 通常数時間以内に返信
                </p>
              </div>
              <button onClick={() => setOpen(false)} aria-label="閉じる" className="rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 3l10 10M13 3L3 13" /></svg>
              </button>
            </header>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-soma-mist px-4 py-5">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed ${
                    m.from === "me" ? "rounded-br-md bg-soma-blue text-white" : "rounded-bl-md bg-white text-slate-700 shadow-sm"
                  }`}>
                    {m.text}
                    {m.link && (
                      <Link href={m.link.href} onClick={() => setOpen(false)} className="mt-2 block font-semibold text-soma-blue">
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
                    <button key={r.q} onClick={() => send(r.q, r)} className="rounded-full bg-white px-3.5 py-2 text-[13px] text-soma-blue ring-1 ring-soma-blue/25 transition hover:bg-soma-blue hover:text-white">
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
                placeholder="メッセージを入力…"
                aria-label="メッセージ"
                className="flex-1 rounded-full bg-slate-50 px-4 py-2.5 text-[14px] outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-soma-blue/30"
              />
              <button disabled={!draft.trim()} aria-label="送信" className="grid h-10 w-10 place-items-center rounded-full bg-soma-blue text-white transition hover:brightness-110 disabled:opacity-40">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M2 8l12-6-4 12-2-5-6-1z" /></svg>
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="rounded-md bg-[#0d1b2a] px-7 py-3.5 text-[15px] tracking-[0.12em] text-white shadow-[0_10px_30px_-8px_rgba(13,27,42,0.5)] transition hover:bg-[#16283c] active:scale-[0.98]"
      >
        {open ? "閉じる" : "今すぐチャット"}
      </button>
    </div>
  );
}
