"use client";
import { useCallback, useEffect, useState } from "react";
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
      { href: "/employers", label: "人事ご担当者さまへ" },
      { href: "/pricing", label: "料金体系" },
    ],
  },
  {
    id: "res",
    label: "リソース",
    items: [
      { href: "/resources/evidence", label: "研究" },
      { href: "/resources/news", label: "お知らせ" },
    ],
  },
];

// Clean frosted surface shared by both halves (on phones the nav pill holds only the hamburger, so it
// becomes a 68px frosted circle matching the logo pill; the hamburger itself has no extra background).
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

// Hamburger: two bars that fold into a cross when the menu is open.
function Burger({ open }) {
  const bar = "absolute left-1/2 h-[2px] w-[24px] -translate-x-1/2 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]";
  return (
    <span aria-hidden className="relative block h-5 w-7">
      <span className={`${bar} ${open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-[6px]"}`} />
      <span className={`${bar} ${open ? "top-1/2 -translate-y-1/2 -rotate-45" : "top-[13px]"}`} />
    </span>
  );
}

// Mobile / tablet menu (below lg, where the nav links are hidden): a full-screen frosted layer that
// covers the page; the logo pill and the hamburger (now a cross) stay on top of it. Every page is one tap away: groups show their label as a small eyebrow with their
// links listed under it (no nested accordions), あなたへ is a plain link, and the CTAs + admin
// login sit at the bottom. Closes on route change, Escape, or the cross.
function MobileMenu({ open, onClose, path, reduce }) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open, onClose]);

  const linkCls = (href) =>
    `flex items-center justify-between rounded-xl px-3 py-3 text-[17px] tracking-[0.04em] transition-colors hover:bg-slate-50 active:bg-slate-50 ${
      path === href ? "text-[#1ECDCA]" : "text-slate-800"
    }`;
  const Arrow = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300" aria-hidden><path d="M9 6l6 6-6 6" /></svg>
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="sheet"
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto fixed inset-0 -z-10 overflow-y-auto bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="メニュー" className="mx-auto max-w-[560px] px-5 pb-10 pt-[104px] md:px-8">
              <ul className="space-y-3">
                {NAV.map((n) =>
                  n.href ? (
                    <li key={n.id}>
                      <Link href={n.href} onClick={onClose} aria-current={path === n.href ? "page" : undefined} className={linkCls(n.href)}>
                        {n.label}
                        <Arrow />
                      </Link>
                    </li>
                  ) : (
                    <li key={n.id}>
                      <p className="px-3 pb-1 text-[12px] font-semibold tracking-[0.12em] text-slate-400">{n.label}</p>
                      <ul>
                        {n.items.map((it) => (
                          <li key={it.label}>
                            <Link href={it.href} onClick={onClose} aria-current={path === it.href ? "page" : undefined} className={linkCls(it.href)}>
                              {it.label}
                              <Arrow />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  )
                )}
              </ul>

              <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-5">
                <Link href="/demo" onClick={onClose} className={`flex h-14 justify-center px-6 text-[16px] ${BTN_PRIMARY}`}>
                  <BtnDot />
                  利用資格を確認
                </Link>
                <Link href="/demo" onClick={onClose} className={`flex h-14 justify-center px-6 text-[16px] ${BTN_OUTLINE}`}>
                  法人向けデモを依頼
                </Link>
                <Link
                  href="/login"
                  onClick={onClose}
                  className={`mt-1 flex items-center justify-center gap-2 py-3 text-[15px] ${path === "/login" ? "text-[#1ECDCA]" : "text-slate-600"}`}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4.5 20.5c1.2-3.6 4.2-5.5 7.5-5.5s6.3 1.9 7.5 5.5" />
                  </svg>
                  管理者ログイン
                </Link>
              </div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function Header() {
  const path = usePathname();
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(null); // menu id under the pointer / focus
  const [open, setOpen] = useState(null); // menu id whose dropdown is open
  const [menuOpen, setMenuOpen] = useState(false); // mobile / tablet hamburger sheet
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useEffect(closeMenu, [path, closeMenu]); // close the sheet after navigating

  const jellySpring = reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28, mass: 0.8 };
  // Menu containing the current page (its label stays #1ECDCA).
  const current = NAV.find((n) => n.href === path || n.items?.some((it) => it.href === path))?.id ?? null;
  // Which menu wears the jelly bean: hovered one, else the one containing the current page.
  const lit = hovered ?? current;

  return (
    <LayoutGroup>
      {/* The navbar is wider than the content frame on purpose (its own margins, up to 1440px). */}
      <header className="pointer-events-none relative mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 pt-4 md:px-8">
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
        <nav className={`pointer-events-auto flex h-[68px] flex-none items-center gap-1 rounded-full p-2 lg:pl-3 ${surface}`}>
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
            className={`ml-1 hidden h-11 w-11 flex-none items-center justify-center rounded-full transition-colors hover:text-[#1ECDCA] lg:flex ${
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
            className={`ml-1 hidden h-full px-5 text-[15px] sm:flex md:px-6 ${BTN_PRIMARY}`}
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

          {/* Hamburger (below lg, where the links above are hidden). On phones it is the only control
              in the pill; 利用資格を確認 moves into the sheet so both pills fit a 375px screen. */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "メニューを閉じる" : "メニューを開く"}
            className="flex h-[52px] w-[52px] flex-none items-center justify-center text-slate-900 transition-colors hover:text-[#1ECDCA] lg:hidden"
          >
            <Burger open={menuOpen} />
          </button>
        </nav>

        <MobileMenu open={menuOpen} onClose={closeMenu} path={path} reduce={reduce} />
      </header>
    </LayoutGroup>
  );
}
