import Link from "next/link";

// Site footer, laid out like EHONICA's: a soft, slowly flowing palette-gradient band with dotted
// link columns, two outlined action boxes and a bottom row, with a row of illustrated characters
// standing right on top of it (public/img/footer-characters.svg, from Desktop/SVG/employeeport.svg).
// The strip is cut into its 9 characters (CHARS) so the space between every character, including
// where the loop restarts, is one even CSS gap. Bump ?v= on CHAR_SRC whenever the SVG changes.
// Gradient: teal -> sky -> brand blue (deep enough for white text), with faint yellow and mint
// glows so it feels soothing and matches the rest of the site.

const COLS = [
  {
    title: "Somaについて",
    links: [
      { href: "/", label: "ホーム" },
      { href: "/#about", label: "ABOUT SOMA" },
      { href: "/#features", label: "機能" },
      { href: "/concept", label: "コンセプト" },
    ],
  },
  {
    title: "サービス",
    links: [
      { href: "/features", label: "使い方" },
      { href: "/for-you", label: "従業員の皆さまへ" },
      { href: "/employers", label: "企業・人事ご担当者さまへ" },
    ],
  },
  {
    title: "サポート",
    links: [
      { href: "/demo", label: "デモを依頼" },
      { href: "/login", label: "管理者ログイン" },
      { href: "/resources/evidence", label: "研究" },
      { href: "/resources/news", label: "お知らせ" },
    ],
  },
];

// Each character's left / right edge in footer-characters.svg units (viewBox "0 66 1653.84 200.6"),
// measured from a render on a black background (so near-white gradient areas count) and padded by
// 4 units so anti-aliased edges aren't clipped.
const CHAR_SRC = "/img/footer-characters.webp"; // 2400×291 raster of the SVG (same aspect, so the units below still apply)
const SVG_W = 1653.84;
const SVG_H = 200.6;
const CHARS = [[93, 181], [255, 362], [435, 570], [643, 733], [806, 898], [971, 1075], [1149, 1238], [1312, 1416], [1489, 1579]];

// One character: a clipping box as wide as the character, with the whole strip slid left behind it.
// --s (set on the track) = rendered height / SVG height, so sizes stay in SVG units.
function Character({ x0, x1 }) {
  return (
    <div className="flex-none overflow-hidden" style={{ width: `calc(${x1 - x0}px * var(--s))`, height: `calc(${SVG_H}px * var(--s))` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={CHAR_SRC}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
        className="block max-w-none"
        style={{ width: `calc(${SVG_W}px * var(--s))`, height: `calc(${SVG_H}px * var(--s))`, marginLeft: `calc(${-x0}px * var(--s))` }}
      />
    </div>
  );
}

function Dot() {
  return <span aria-hidden className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-white/90" />;
}

export default function Footer() {
  return (
    // No background of its own above the band: the page (white) shows through, and a section that
    // runs underneath (GetInTouch's gradient) carries on right down to the footer band.
    <footer className="relative">
      {/* Characters standing right on top of the footer band, evenly spaced edge to edge and drifting
          slowly to the left forever. The track holds the 9 characters 4 times (each half ~2,900px at
          desktop, wider than a 2560px screen) and moves by exactly -50%, so the loop is seamless.
          The gap is padding on each item (not flex gap) so the two halves are exactly equal. */}
      <div className="relative z-10 overflow-hidden pt-24 md:pt-32" aria-hidden>
        <div className="footer-marquee flex w-max items-end [--s:0.548] md:[--s:0.698]">
          {Array.from({ length: 4 }, (_, r) =>
            CHARS.map(([x0, x1], i) => (
              <div key={`${r}-${i}`} className="flex-none pr-14 md:pr-24">
                <Character x0={x0} x1={x1} />
              </div>
            ))
          )}
        </div>
      </div>
      <div className="footer-flow relative overflow-hidden text-white">
        <div aria-hidden className="footer-glow-a pointer-events-none absolute -left-24 -top-24 h-[360px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(143,227,214,0.55),rgba(143,227,214,0))] blur-[30px]" />
        <div aria-hidden className="footer-glow-b pointer-events-none absolute -right-16 top-10 h-[320px] w-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(251,255,140,0.35),rgba(251,255,140,0))] blur-[40px]" />

        <div className="relative mx-auto grid max-w-[1280px] gap-12 px-8 pb-10 pt-14 md:grid-cols-12 md:gap-8 md:px-[52px] lg:px-8">
          {/* Link columns */}
          <nav className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 md:col-span-8">
            {COLS.map((c) => (
              <div key={c.title}>
                <p className="text-[12px] font-semibold tracking-[0.2em] text-white/70">{c.title}</p>
                <ul className="mt-4 space-y-3 text-[14px] tracking-[0.06em]">
                  {c.links.map((l) => (
                    <li key={l.href} className="flex gap-2.5">
                      <Dot />
                      <Link href={l.href} className="underline-offset-4 transition hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Action boxes (EHONICA's order / contact boxes) */}
          <div className="flex flex-col gap-4 md:col-span-4">
            <Link
              href="/demo"
              className="flex items-center gap-3 rounded-[14px] px-5 py-4 group ring-1 ring-white/60 transition-colors duration-300 hover:bg-white hover:text-[#1ECDCA] hover:ring-white hover:[text-shadow:none]"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="3" y="4" width="18" height="17" rx="2.5" />
                <path d="M3 9h18M8 2v4M16 2v4" />
              </svg>
              <span className="text-[14px] font-semibold tracking-[0.08em]">デモを依頼</span>
              <span className="ml-auto text-[11px] tracking-[0.12em] text-white/70 transition-colors duration-300 group-hover:text-[#1ECDCA]/70">Demo</span>
            </Link>
            <Link
              href="/demo"
              className="flex items-center gap-3 rounded-[14px] px-5 py-4 group ring-1 ring-white/60 transition-colors duration-300 hover:bg-white hover:text-[#1ECDCA] hover:ring-white hover:[text-shadow:none]"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              <span className="text-[14px] font-semibold tracking-[0.08em]">お問い合わせ</span>
              <span className="ml-auto text-[11px] tracking-[0.12em] text-white/70 transition-colors duration-300 group-hover:text-[#1ECDCA]/70">Contact</span>
            </Link>
          </div>
        </div>

        {/* Bottom row */}
        <div className="relative mx-auto max-w-[1280px] px-8 md:px-[52px] lg:px-8">
          <div className="flex flex-col gap-3 border-t border-white/30 py-8 text-[12px] tracking-[0.08em] text-white/85 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[18px] font-semibold tracking-[0.1em] text-white">Soma</p>
              <p className="mt-1">あたたかく、折れないココロへ。はたらく人のこころのウェルビーイング・プログラム</p>
            </div>
            <p className="tracking-[0.14em]">© Soma. All rights reserved.</p>
          </div>
        </div>
      </div>

    </footer>
  );
}
