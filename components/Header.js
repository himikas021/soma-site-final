"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, LayoutGroup, useReducedMotion } from "framer-motion";

const NAV = [
  { href: "/concept", label: "コンセプト" },
  { href: "/features", label: "機能" },
  { href: "/pricing", label: "料金体系" },
  { href: "/login", label: "管理者ログイン" },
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

export default function Header() {
  const path = usePathname();
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState(null);

  const jellySpring = reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 28, mass: 0.8 };

  // Which link wears the jelly bean: hovered one, else the current page.
  const lit = hovered ?? NAV.find((n) => n.href === path)?.href ?? null;

  return (
    <LayoutGroup>
      <header className="pointer-events-none mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 pt-4 md:px-6">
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
          <ul className="hidden items-center gap-1 text-[15px] md:flex" onMouseLeave={() => setHovered(null)}>
            {NAV.map((n) => {
              const on = lit === n.href;
              return (
                <li key={n.href} className="relative">
                  {on && (
                    <motion.span
                      layoutId="jelly"
                      transition={jellySpring}
                      className="absolute inset-0 rounded-full"
                      style={jelly}
                    />
                  )}
                  <Link
                    href={n.href}
                    aria-current={path === n.href ? "page" : undefined}
                    onMouseEnter={() => setHovered(n.href)}
                    onFocus={() => setHovered(n.href)}
                    onBlur={() => setHovered(null)}
                    className={`relative block rounded-full px-6 py-3 outline-none transition-colors duration-200 ${
                      on ? "text-soma-blue" : "text-slate-800"
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/demo"
            className="ml-1 flex h-full items-center gap-2 rounded-full bg-gradient-to-b from-[#5A93F0] to-soma-blue px-6 text-[15px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_8px_18px_-8px_rgba(64,127,235,0.75)] transition hover:brightness-110 active:scale-[0.98] md:px-8"
          >
            <span aria-hidden className="inline-block h-2 w-2 rounded-full bg-soma-yellow" />
            デモを依頼
          </Link>
        </nav>
      </header>
    </LayoutGroup>
  );
}
