"use client";
import { motion } from "framer-motion";

export default function VitalityRing({ value = 74 }) {
  const r = 88, c = 2 * Math.PI * r;
  return (
    <div className="relative mx-auto h-[220px] w-[220px]">
      <svg viewBox="0 0 220 220" className="h-full w-full -rotate-90">
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#62C9C8" />
            <stop offset="55%" stopColor="#67C1E3" />
            <stop offset="100%" stopColor="#407FEB" />
          </linearGradient>
        </defs>
        <circle cx="110" cy="110" r={r} fill="none" stroke="#EEF5F7" strokeWidth="16" />
        <motion.circle
          cx="110" cy="110" r={r} fill="none" stroke="url(#ring)" strokeWidth="16" strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - value / 100) }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[52px] font-semibold leading-none text-slate-900">{value}<span className="text-[22px]">%</span></span>
        <span className="mt-2 text-[13px] text-slate-500">組織バイタリティ</span>
      </div>
    </div>
  );
}
