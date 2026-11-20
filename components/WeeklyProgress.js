"use client";
import { motion, useReducedMotion } from "framer-motion";

// Employee-side weekly progress (from the app mock): a soft glass ring showing 2/3 sessions this
// week over a pastel glow, plus two stat cards. Built in code (not the PNG) so it stays crisp.
const DONE = 2;
const GOAL = 3;

function PersonIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="4.2" r="2.2" fill="currentColor" stroke="none" />
      <path d="M5 10h14M12 8.5v5.5M12 14l-4 6M12 14l4 6" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden>
      <path d="M13.5 2 5 13.5h6L10 22l9-12h-6.2L13.5 2z" fill="currentColor" />
    </svg>
  );
}

function Stat({ icon, tint, value, label }) {
  return (
    <div className="flex flex-col items-center rounded-[26px] bg-white px-3 pb-4 pt-4 shadow-[0_14px_34px_-14px_rgba(31,42,55,0.18)] ring-1 ring-slate-900/[0.03]">
      <span className={`grid h-11 w-11 place-items-center rounded-full ${tint}`}>{icon}</span>
      <span className="mt-3 text-[30px] font-semibold leading-none text-[#1d3445]">{value}</span>
      <span className="mt-2 text-[11px] text-slate-500">{label}</span>
    </div>
  );
}

export default function WeeklyProgress() {
  const reduce = useReducedMotion();
  const r = 88;
  const c = 2 * Math.PI * r;
  const gap = 0.025; // small break before the start, as in the mock
  const arc = (DONE / GOAL) * (1 - gap);

  return (
    <div>
      <div className="relative mx-auto aspect-square w-full max-w-[260px]">
        {/* outer glass halo */}
        <div className="absolute inset-0 rounded-full bg-white/50 shadow-[0_0_60px_10px_rgba(98,201,200,0.12)] ring-1 ring-white" />
        {/* inner pastel glow */}
        <div className="absolute inset-[16%] overflow-hidden rounded-full bg-white">
          <div className="absolute -left-[10%] bottom-[-5%] h-[70%] w-[70%] rounded-full bg-[#FBFF8C]/70 blur-2xl" />
          <div className="absolute right-[-10%] top-[30%] h-[60%] w-[60%] rounded-full bg-[#67E3EC]/45 blur-2xl" />
          <div className="absolute left-[15%] top-[5%] h-[45%] w-[45%] rounded-full bg-[#62C9C8]/25 blur-2xl" />
        </div>

        <svg viewBox="0 0 220 220" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden>
          <defs>
            <linearGradient id="wp-arc" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1ECDCA" />
              <stop offset="100%" stopColor="#5DE6E3" />
            </linearGradient>
          </defs>
          <circle cx="110" cy="110" r={r} fill="none" stroke="#ffffff" strokeWidth="11" />
          <motion.circle
            cx="110" cy="110" r={r} fill="none" stroke="url(#wp-arc)" strokeWidth="11"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            whileInView={{ strokeDashoffset: c * (1 - arc) }}
            viewport={{ once: true, margin: "-60px" }}
            transition={reduce ? { duration: 0 } : { duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            style={{ fontFamily: "'Hiragino Sans', 'Hiragino Kaku Gothic ProN', sans-serif", fontWeight: 200 }}
            className="text-[58px] leading-none tracking-[0.02em] text-[#1ECDCA]"
          >
            {DONE}/{GOAL}
          </span>
          <span className="mt-3 text-[13px] font-semibold tracking-[0.04em] text-[#1BB9B6]">今週の達成度</span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <Stat icon={<PersonIcon />} tint="bg-[#E2F7F6] text-[#1ECDCA]" value="5" label="合計セッション数" />
        <Stat icon={<BoltIcon />} tint="bg-[#FDF8B5] text-[#E2C21B]" value="1" label="週の目標達成" />
      </div>
    </div>
  );
}
