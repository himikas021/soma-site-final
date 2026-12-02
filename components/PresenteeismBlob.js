"use client";
import { useEffect, useRef, useState } from "react";
import BlobParticles from "./BlobParticles";

// Closing section of the concept page (sits right above the footer): a row of presenteeism
// statistics, then a clean white panel with the fine-grain particle blob rising from the bottom
// centre. Layout modelled on Stripe's stats row + particle burst. The gradient hairlines on the
// stats row's borders follow the cursor horizontally (eased, like the bento tiles).
//
// Figures: Yoshimoto T, Oka H, Fujii T, Nagata T, Matsudaira K. "The Economic Burden of Lost
// Productivity due to Presenteeism Caused by Health Conditions Among Workers in Japan."
// J Occup Environ Med. 2020;62(10):883–888. https://pmc.ncbi.nlm.nih.gov/articles/PMC7537733/
// Online survey of 10,000 Japanese workers (20–69), Sep–Oct 2019. Costs are reported in USD and
// converted here at the paper's own rate (1 USD = 109.9735 JPY):
//   mental illness 31.7B USD ≈ 3.49兆円; neck/shoulder 28B USD ≈ 3.08兆円; low back 27.5B USD ≈ 3.02兆円.
const STATS = [
  { n: "36.8%", label: "過去4週間に、健康上の問題で\n仕事に支障があった労働者の割合" },
  { n: "40.2%", label: "40代の有病率。\n全年代で最も高い水準" },
  { n: "約3.5兆円", label: "メンタルヘルス不調による\nプレゼンティーズムの年間損失" },
  { n: "約3兆円", label: "首・肩こり、腰痛それぞれによる\nプレゼンティーズムの年間損失" },
];

const HINT_IDLE_MS = 2 * 60 * 1000;

export default function PresenteeismBlob() {
  const ref = useRef(null);
  // Hover hint: shown on arrival, hidden while/after the cursor touches the blob, and shown again
  // once the blob has been left alone for HINT_IDLE_MS.
  const [hint, setHint] = useState(true);
  const lastTouch = useRef(0);
  const onTouch = () => {
    lastTouch.current = Date.now();
    setHint(false); // no re-render when already false
  };
  useEffect(() => {
    const id = setInterval(() => {
      if (lastTouch.current && Date.now() - lastTouch.current >= HINT_IDLE_MS) setHint(true);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  // Ease the accent's centre (--ax, % of the card width) toward the cursor; it stays where the
  // cursor left it. Writes a CSS variable only, so there are no React re-renders.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 22, cur = 22, raf = 0, last = 0;
    const tick = (now) => {
      const dt = last ? Math.min(now - last, 64) : 16.7;
      last = now;
      const k = reduce ? 1 : 1 - Math.pow(1 - 0.12, dt / 16.7);
      cur += (target - cur) * k;
      el.style.setProperty("--ax", `${cur.toFixed(2)}%`);
      if (Math.abs(target - cur) > 0.05) raf = requestAnimationFrame(tick);
      else { raf = 0; last = 0; }
    };
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      target = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    el.addEventListener("pointermove", onMove);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("pointermove", onMove); };
  }, []);

  return (
    // Full-bleed band on the site-wide page colour (white); content stays on the site frame
    // (1280px).
    <section className="pb-16">
      <div ref={ref} className="relative overflow-hidden bg-white">
        {/* Stats row */}
        <div className="relative">
          <span aria-hidden className="stat-accent absolute inset-x-0 top-0 h-px" />
          <span aria-hidden className="stat-accent absolute inset-x-0 -bottom-px h-px" />
          <dl className="mx-auto grid max-w-[1280px] grid-cols-2 gap-x-6 gap-y-10 px-8 md:px-[52px] lg:px-8 py-12 md:grid-cols-4 md:py-14">
            {STATS.map((s) => (
              // Each stat darkens on hover (number to near-black, label a step darker).
              <div key={s.n} className="group cursor-default text-center">
                <dt className="sr-only">{s.label.replace("\n", "")}</dt>
                <dd className="text-[34px] font-light leading-none tracking-[-0.01em] text-slate-500 transition-colors duration-300 group-hover:text-slate-900 md:text-[46px]">
                  {s.n}
                </dd>
                <dd className="mt-3 whitespace-pre-line text-[13px] leading-[1.7] text-slate-500 transition-colors duration-300 group-hover:text-slate-700 md:text-[14px]">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Clean white panel with the fine-grain particle blob, centred on the bottom edge */}
        {/* fit > 1 because the artwork has transparent padding; fitWidth keeps it inside phones.
            radius = size of the teal circle the cursor opens in the dots (110 felt too big, 60 too small; 85 → 100 on 2026-11-30). */}
        <div className="relative h-[420px] md:h-[740px]">
          <BlobParticles hoverColor="#1ECDCA" radius={100} anchor="bottom" fit={1.22} fitWidth={0.95} onTouch={onTouch} />

          {/* Hover hint above the blob's head (over the leaves), pointing down at it. Mouse/trackpad
              only: the canvas doesn't react to touch. */}
          <div
            aria-hidden
            className={`pointer-events-none absolute left-1/2 top-10 hidden -translate-x-1/2 flex-col items-center gap-2.5 transition-opacity duration-700 [@media(hover:hover)]:flex ${hint ? "opacity-100" : "opacity-0"}`}
          >
            <span className="whitespace-nowrap rounded-full bg-white/85 px-3.5 py-1.5 text-[12px] tracking-[0.08em] text-slate-600 shadow-soft backdrop-blur-sm">
              カーソルでなでてみてください
            </span>
            <span className="relative flex h-5 w-5 items-center justify-center">
              <span className="blob-hint-ring absolute inset-0 rounded-full border border-[#1ECDCA]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#1ECDCA] shadow-[0_0_0_4px_rgba(30,205,202,0.18)]" />
            </span>
          </div>
        </div>

        <p className="mx-auto max-w-[1280px] px-8 md:px-[52px] lg:px-8 py-4 text-center text-[11px] leading-relaxed text-slate-400">
          出典：Yoshimoto T, et al. J Occup Environ Med. 2020;62(10):883–888（日本の労働者10,000人を対象としたオンライン調査、2019年）。
          金額は論文の米ドル値を1ドル＝109.97円で換算。{" "}
          <a
            href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7537733/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-slate-300 underline-offset-2 hover:text-[#1ECDCA]"
          >
            論文を見る
          </a>
        </p>
      </div>
    </section>
  );
}
