"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BTN_PRIMARY, BTN_OUTLINE, BtnDot } from "./buttons";
import { motion, AnimatePresence, LayoutGroup, useReducedMotion } from "framer-motion";

// Navbar menus (Japanese versions of: How It Works / For You / For Organizations / Resources).
// Items without a page yet are listed as 準備中 (no link) so nothing leads to a dead page.
const NAV = [
  {
    id: "how",
    label: "仕組み",
    items: [
      { href: "/concept", label: "コンセプト" },
      { href: "/features", label: "使い方" },
    ],
  },
  {
    id: "you",
    label: "あなたへ",
    href: "/for-you", // plain link, no dropdown
  },
  {
    id: "org",
    label: "法人の方へ",
    items: [
      { href: "/pricing", label: "料金体系" },
      { href: "/employers", label: "企業・人事ご担当者さまへ" },
    ],
  },
  {
    id: "res",
    label: "リソース",
    items: [
      { href: "/resources/news", label: "お知らせ" },
      { href: "/resources/articles", label: "健康コラム" },
    ],
  },
];

// Clean frosted surface shared by both halves.
const surface =
  "bg-white/80 backdrop-blur-xl backdrop-saturate-150 shadow-[0_14px_36px_-14px_rgba(31,42,55,0.16)]";

// Jelly bean: translucent pale capsule, glossy top edge, soft halo. Lets the bar show through.
const jelly = {
  background: "linear-gradient(180deg, rgba(244,247,251,0.72) 0%, rgba(230,237,245,0.62) 100%)",
  border: "1px solid rgba(255,255,255,0.85)",
  backdropFilter: "blur(6px)",
  WebkitBackdropFilter: "blur(6px)",
  boxShadow: [
    "inset 0 1px 1px rgba(255,255,255,0.95)",
    "inset 0 -1px 2px rgba(140,160,190,0.10)",
    "0 6px 16px -6px rgba(120,140,170,0.30)",
  ].join(", "),
};

function Chevron({ open }) {
  return (
    <svg
      width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden
      className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
    >
      <path d="M3 4.5 6 7.5 9 4.5" />
    </svg>
  );
}

export default function Header() {
  const path = usePathname();
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(null); // menu id under the pointer / focus
  const [open, setOpen] = useState(null); // menu id whose dropdown is open

  const jellySpring = reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28, mass: 0.8 };
  // Menu containing the current page (its label stays #1ECDCA).
  const current = NAV.find((n) => n.href === path || n.items?.some((it) => it.href === path))?.id ?? null;
  // Which menu wears the jelly bean: hovered one, else the one containing the current page.
  const lit = hovered ?? current;

  return (
    <LayoutGroup>
      {/* The navbar is wider than the content frame on purpose (its own margins, up to 1440px). */}
      <header className="pointer-events-none mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 pt-4 md:px-8">
        {/* Logo pill */}
        <div className={`pointer-events-auto h-[68px] flex-none rounded-full ${surface}`}>
          <Link href="/" aria-label="Soma ホーム" className="flex h-full items-center gap-3 pl-4 pr-5 sm:gap-4 sm:pl-6 sm:pr-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/soma-blob.svg" alt="" width="52" height="45" className="h-9 w-auto sm:h-[45px]" />
            <span aria-hidden className="h-7 w-px bg-slate-900/10 sm:h-8" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/soma-wordmark.svg" alt="Soma" width="88" height="27" className="h-[22px] w-auto sm:h-[27px]" />
          </Link>
        </div>

        {/* Nav pill */}
        <nav className={`pointer-events-auto flex h-[68px] flex-none items-center gap-1 rounded-full p-2 pl-3 ${surface}`}>
          <ul
            className="hidden items-center gap-1 text-[15px] lg:flex"
            onMouseLeave={() => { setHovered(null); setOpen(null); }}
          >
            {NAV.map((n) => {
              const on = lit === n.id;
              const isOpen = open === n.id;
              const teal = hovered === n.id || isOpen || current === n.id;
              // Plain link entry (no dropdown): same jelly-bean hover, no chevron.
              if (n.href) {
                return (
                  <li
                    key={n.id}
                    className="relative"
                    onMouseEnter={() => { setHovered(n.id); setOpen(null); }}
                    onBlur={() => setHovered(null)}
                  >
                    {on && (
                      <motion.span layoutId="jelly" transition={jellySpring} className="absolute inset-0 rounded-full" style={jelly} />
                    )}
                    <Link
                      href={n.href}
                      onFocus={() => { setHovered(n.id); setOpen(null); }}
                      aria-current={path === n.href ? "page" : undefined}
                      className={`relative flex items-center rounded-full px-5 py-3 outline-none transition-colors duration-200 ${
                        teal ? "text-[#1ECDCA]" : "text-slate-800"
                      }`}
                    >
                      {n.label}
                    </Link>
                  </li>
                );
              }
              return (
                <li
                  key={n.id}
                  className="relative"
                  onMouseEnter={() => { setHovered(n.id); setOpen(n.id); }}
                  onKeyDown={(e) => { if (e.key === "Escape") setOpen(null); }}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) { setOpen(null); setHovered(null); }
                  }}
                >
                  {on && (
                    <motion.span
                      layoutId="jelly"
                      transition={jellySpring}
                      className="absolute inset-0 rounded-full"
                      style={jelly}
                    />
                  )}
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`menu-${n.id}`}
                    onClick={() => setOpen(isOpen ? null : n.id)}
                    onFocus={() => setHovered(n.id)}
                    className={`relative flex items-center gap-1.5 rounded-full px-5 py-3 outline-none transition-colors duration-200 ${
                      teal ? "text-[#1ECDCA]" : "text-slate-800"
                    }`}
                  >
                    {n.label}
                    <Chevron open={isOpen} />
                  </button>

                  {/* Dropdown. The pt-3 wrapper bridges the gap so the pointer can travel into it. */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        id={`menu-${n.id}`}
                        initial={reduce ? false : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 top-full z-50 pt-3"
                      >
                        <ul className="w-[240px] rounded-2xl bg-white/95 p-2 shadow-[0_18px_40px_-16px_rgba(31,42,55,0.28)] ring-1 ring-slate-900/[0.06] backdrop-blur-xl">
                          {n.items.map((it) =>
                            it.href ? (
                              <li key={it.label}>
                                <Link
                                  href={it.href}
                                  onClick={() => { setOpen(null); setHovered(null); }}
                                  aria-current={path === it.href ? "page" : undefined}
                                  className="group block rounded-xl px-4 py-3 outline-none transition-colors hover:bg-slate-50 focus-visible:bg-slate-50"
                                >
                                  <span className={`block text-[15px] transition-colors group-hover:text-[#1ECDCA] group-focus-visible:text-[#1ECDCA] ${path === it.href ? "text-[#1ECDCA]" : "text-slate-800"}`}>
                                    {it.label}
                                  </span>
                                </Link>
                              </li>
                            ) : (
                              <li key={it.label} className="px-4 py-3">
                                <span className="block text-[15px] text-slate-400">{it.label}</span>
                              </li>
                            )
                          )}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          {/* Admin login (user icon) */}
          <Link
            href="/login"
            aria-label="管理者ログイン"
            title="管理者ログイン"
            className={`ml-1 hidden h-11 w-11 flex-none items-center justify-center rounded-full transition-colors hover:text-[#1ECDCA] sm:flex ${
              path === "/login" ? "text-[#1ECDCA]" : "text-slate-800"
            }`}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              <circle cx="12" cy="8" r="4" />
              <path d="M4.5 20.5c1.2-3.6 4.2-5.5 7.5-5.5s6.3 1.9 7.5 5.5" />
            </svg>
          </Link>

          {/* Check eligibility (filled). No eligibility page yet, so it goes to the demo page. */}
          <Link
            href="/demo"
            className={`ml-1 flex h-full px-5 text-[15px] md:px-6 ${BTN_PRIMARY}`}
          >
            <BtnDot />
            利用資格を確認
          </Link>

          {/* Request business demo (outline) */}
          <Link
            href="/demo"
            className={`ml-1 hidden h-full px-5 text-[15px] xl:flex md:px-6 ${BTN_OUTLINE}`}
          >
            法人向けデモを依頼
          </Link>
        </nav>
      </header>
    </LayoutGroup>
  );
}
