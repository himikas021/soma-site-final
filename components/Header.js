"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/concept", label: "コンセプト" },
  { href: "/features", label: "機能" },
  { href: "/pricing", label: "料金体系" },
];

export default function Header() {
  const path = usePathname();
  return (
    <header className="relative z-20 border-b border-slate-900/[0.06]">
      <div className="mx-auto flex h-24 max-w-[1180px] items-center justify-between px-6">
        <div className="flex items-center gap-12">
          <Link href="/" className="text-[26px] font-semibold tracking-[0.06em] text-slate-900">
            Soma
          </Link>
          <nav className="hidden items-center gap-10 text-[15px] font-semibold md:flex">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`transition hover:text-soma-blue ${path === n.href ? "text-soma-blue" : "text-slate-800"}`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden rounded-md bg-white px-6 py-3 text-[15px] font-semibold text-soma-blue shadow-sm ring-1 ring-slate-900/5 transition hover:bg-slate-50 sm:block"
          >
            管理者ログイン
          </Link>
          <Link
            href="/demo"
            className="rounded-md bg-soma-blue px-6 py-3 text-[15px] font-semibold text-white transition hover:brightness-110"
          >
            デモを依頼 ›
          </Link>
        </div>
      </div>
    </header>
  );
}
