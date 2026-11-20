"use client";
import { motion, useReducedMotion } from "framer-motion";

// Half-ring score gauge (from data-mock-2): 82/100 in teal, remainder in yellow,
// with a short explanation underneath. Sits directly on the tile — no white card.
const SCORE = 82;

export default function RoiGauge() {
  const reduce = useReducedMotion();
  const arc = "M 26 132 A 104 104 0 0 1 234 132"; // semicircle, left -> right over the top
  const ease = reduce ? { duration: 0 } : { duration: 2, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className="mx-auto w-full max-w-[300px] text-center">
      <div className="relative">
        <svg viewBox="0 0 260 140" className="w-full" aria-hidden>
          {/* remainder (yellow) */}
          <path d={arc} pathLength="100" fill="none" stroke="#E8F000" strokeWidth="40" />
          {/* score (teal), drawn in over the yellow */}
          <motion.path
            d={arc} pathLength="100" fill="none" stroke="#1ECDCA" strokeWidth="40"
            strokeDasharray="100"
            initial={{ strokeDashoffset: 100 }}
            whileInView={{ strokeDashoffset: 100 - SCORE }}
            viewport={{ once: true, margin: "-60px" }}
            transition={ease}
          />
        </svg>
        <p className="absolute inset-x-0 bottom-0 flex items-baseline justify-center gap-2 roi-ink-main">
          <span className="text-[46px] font-bold leading-none">{SCORE}</span>
          <span className="text-[20px] font-bold">/ 100</span>
        </p>
      </div>

      <p className="mt-9 text-[16px] font-bold tracking-[0.04em] roi-ink-accent">推定目標</p>
      <div className="mt-1.5 space-y-1 text-[12px] leading-relaxed roi-ink-sub">
        <p>前週比で15%の改善が見られます</p>
        <p>チームのストレス回復力が高まっています</p>
        <p>4週間の平均値を基に算出</p>
      </div>
    </div>
  );
}
