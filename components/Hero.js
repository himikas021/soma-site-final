import Header from "./Header";
import Ribbon from "./Ribbon";

// Shared hero: moving palette ribbon + header + heading block.
export default function Hero({ eyebrow, lines, sub, children, large = false }) {
  return (
    <section className="relative overflow-hidden bg-white">
      <Ribbon />
      <Header />
      <div
        className={`relative z-10 mx-auto max-w-[1180px] border-x border-slate-900/[0.06] px-6 md:px-16 ${
          large ? "pb-40 pt-20 md:pt-24" : "pb-28 pt-16 md:pt-20"
        }`}
      >
        {eyebrow && (
          <p className="fade-up text-[16px] font-semibold tracking-[0.12em] text-slate-700">{eyebrow}</p>
        )}
        <h1
          style={{ animationDelay: "0.15s" }}
          className={`fade-up max-w-[1080px] font-normal leading-[1.6] tracking-[0.1em] text-slate-900 [text-shadow:0_0_24px_rgba(255,255,255,0.7)] ${
            large ? "mt-12 text-[34px] md:text-[56px]" : "mt-8 text-[30px] md:text-[46px]"
          }`}
        >
          {lines.map((l) => (
            <span key={l} className="block">{l}</span>
          ))}
          {sub && (
            <span
              className={`mt-6 block leading-[1.7] tracking-[0.12em] text-[#4f6683] ${
                large ? "text-[22px] md:text-[32px]" : "text-[18px] md:text-[24px]"
              }`}
            >
              {sub}
            </span>
          )}
        </h1>
        {children && (
          <div style={{ animationDelay: "0.4s" }} className="fade-up mt-14">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
