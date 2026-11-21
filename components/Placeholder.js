// Soft brand-palette image placeholder until real photos are ready. `ratio` is a Tailwind
// aspect class (default 4:3); `label` says what photo belongs there.
export default function Placeholder({ label, ratio = "aspect-[4/3]", className = "" }) {
  return (
    <div className={`relative ${ratio} overflow-hidden rounded-[20px] ring-1 ring-slate-900/[0.05] ${className}`}>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_90%_at_20%_15%,#FBFF8C_0%,rgba(251,255,140,0)_55%),radial-gradient(110%_100%_at_90%_90%,#67C1E3_0%,rgba(103,193,227,0)_60%),linear-gradient(135deg,#F5FBFC,#E3F5F4)] opacity-80" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-500">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <circle cx="9" cy="10" r="1.6" />
          <path d="m21 16-5-5-8 8" />
        </svg>
        <span className="text-[12px] tracking-[0.12em]">{label}</span>
      </div>
    </div>
  );
}
