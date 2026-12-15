// Placeholder "screenshots" of the Soma app, drawn in HTML/CSS.
// Swap any of these for a real <Image src="/app/xxx.png" /> when screenshots exist.
import LazyVideo from "./LazyVideo";
import { PHONE_BEZEL, PHONE_SCREEN } from "./PhoneFrame";

export function PhoneTap() {
  // Real app prototype recording (public/videos/soma-sample.mp4, 540x1126 H.264, faststart).
  // The recording includes its own iPhone bezel (screen = x 17–520, y 14–1107 of 540x1126), so the
  // video is over-sized and offset to push that bezel outside this screen's rounded mask —
  // otherwise you'd see a phone inside a phone. (108% / 105.4% keep the video's exact aspect.)
  return (
    <div className={`w-[230px] rounded-[38px] p-3 ${PHONE_BEZEL}`}>
      <div className={`relative h-[440px] overflow-hidden rounded-[28px] bg-slate-900 ${PHONE_SCREEN}`}>
        <LazyVideo
          className="absolute left-[-3.8%] top-[-2.5%] h-[105.4%] w-[108%] max-w-none object-cover"
          src="/videos/soma-sample.mp4"
          poster="/videos/soma-sample-poster.jpg"
          aria-label="Somaアプリのデモ"
        />
      </div>
    </div>
  );
}

export function SessionPlayer() {
  const bars = [6, 12, 18, 10, 22, 30, 16, 26, 34, 20, 14, 28, 36, 24, 12, 18, 30, 22, 10, 16, 26, 14, 8, 12];
  return (
    <div className="w-[420px] overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-slate-900/5">
      <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50/70 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
        <span className="mx-auto rounded-full bg-white px-6 py-1 text-[10px] text-slate-400 ring-1 ring-slate-100">app.soma.jp/session</span>
      </div>
      <div className="p-6">
        <p className="text-[13px] font-semibold tracking-wider text-slate-800">SOMA</p>
        <p className="mt-5 text-[11px] text-slate-400">いまのセッション</p>
        <p className="mt-1 text-[17px] text-slate-800">肩と首のマイクロムーブメント</p>
        <div className="mt-6 flex h-12 items-end gap-[5px]">
          {bars.map((h, i) => (
            <span
              key={i}
              className="wave-bar w-[9px] rounded-full bg-gradient-to-t from-soma-blue to-soma-teal"
              style={{ height: h + 8, animationDelay: `${i * 0.08}s` }}
            />
          ))}
        </div>
        <div className="mt-6 h-1.5 w-full rounded-full bg-slate-100">
          <div className="h-full w-[42%] rounded-full bg-gradient-to-r from-soma-teal to-soma-blue" />
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-slate-400"><span>1:16</span><span>3:00</span></div>
        <div className="mt-6 grid grid-cols-3 gap-2 text-center text-[11px]">
          {["不安", "根付", "エネルギ"].map((t, i) => (
            <span key={t} className={`rounded-md py-2 ${i === 0 ? "bg-soma-sky/15 text-soma-blue" : "bg-slate-50 text-slate-500"}`}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function VitalityMini() {
  const r = 52;
  const c = 2 * Math.PI * r;
  const bars = [20, 28, 24, 34, 30, 40, 36, 46, 38, 52, 44, 58, 50, 62, 56, 70, 60, 66, 74, 68];
  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-white p-5 shadow-lg ring-1 ring-slate-900/5">
        <p className="text-[12px] text-slate-400">会社活力性スコア</p>
        <div className="mt-3 flex items-center gap-5">
          <svg width="128" height="128" viewBox="0 0 128 128" aria-hidden>
            <defs>
              <linearGradient id="vring" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#62C9C8" />
                <stop offset="100%" stopColor="#407FEB" />
              </linearGradient>
            </defs>
            <circle cx="64" cy="64" r={r} stroke="#EEF6F8" strokeWidth="12" fill="none" />
            <circle cx="64" cy="64" r={r} stroke="url(#vring)" strokeWidth="12" fill="none" strokeLinecap="round"
              strokeDasharray={c} strokeDashoffset={c * 0.26} transform="rotate(-90 64 64)" />
            <text x="64" y="70" textAnchor="middle" fontSize="24" fill="#0f172a">74%</text>
          </svg>
          <div>
            <p className="text-[13px] text-slate-700">自律神経バランス</p>
            <p className="mt-1 text-[11px] leading-relaxed text-soma-teal">安定・回復モード</p>
          </div>
        </div>
      </div>
      <div className="rounded-xl bg-white p-5 shadow-lg ring-1 ring-slate-900/5">
        <p className="text-[12px] text-slate-400">過去30日間のセッション数</p>
        <p className="mt-1 text-[17px] text-slate-800">12,480</p>
        <div className="mt-4 flex h-28 items-end gap-[6px]">
          {bars.map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-gradient-to-t from-soma-blue to-soma-sky" style={{ height: `${h + 20}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function TokensCard() {
  const t = [
    { n: "不安", d: "呼吸を整え、心拍をゆるめる", c: "#67C1E3" },
    { n: "根付", d: "足裏から重心を取り戻す", c: "#62C9C8" },
    { n: "エネルギ", d: "背骨をほどき、目を覚ます", c: "#FBFF8C" },
  ];
  return (
    <div className="w-[300px] space-y-3">
      {t.map((x) => (
        <div key={x.n} className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-lg ring-1 ring-slate-900/5">
          <span className="h-11 w-11 shrink-0 rounded-full" style={{ background: `radial-gradient(circle at 35% 30%, #fff, ${x.c})` }} />
          <div>
            <p className="text-[14px] text-slate-800">{x.n}</p>
            <p className="text-[11px] text-slate-400">{x.d}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function CheckInChat() {
  return (
    <div className="w-[300px] space-y-3 text-[12px] leading-relaxed">
      <div className="rounded-xl bg-white p-4 text-slate-600 shadow-lg ring-1 ring-slate-900/5">
        いまの身体の感じに、いちばん近いものは？
      </div>
      <div className="ml-8 rounded-xl bg-[#1ECDCA] p-4 text-white shadow-lg">肩がこわばっていて、少し焦っています。</div>
      <div className="rounded-xl bg-white p-4 text-slate-600 shadow-lg ring-1 ring-slate-900/5">
        ありがとうございます。3分間、肩をほどくセッションを用意しました。評価はしません。
      </div>
      <div className="rounded-lg bg-soma-mist py-2.5 text-center text-soma-blue ring-1 ring-soma-sky/30">セッションをはじめる</div>
    </div>
  );
}

export function RoiCard() {
  return (
    <div className="w-[300px] rounded-xl bg-white p-5 shadow-lg ring-1 ring-slate-900/5">
      <p className="text-[12px] text-slate-400">今月回復した生産性</p>
      <p className="mt-2 bg-gradient-to-r from-soma-teal to-soma-blue bg-clip-text text-[30px] font-light text-transparent">350 時間</p>
      <p className="bg-gradient-to-r from-soma-teal to-soma-blue bg-clip-text text-[22px] font-light text-transparent">1,200,000 円</p>
      <svg viewBox="0 0 260 80" className="mt-4 w-full" aria-hidden>
        <defs>
          <linearGradient id="roiFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#62C9C8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#62C9C8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 70 C40 66 60 58 90 52 S150 40 180 26 S230 12 260 8 L260 80 L0 80 Z" fill="url(#roiFill)" />
        <path d="M0 70 C40 66 60 58 90 52 S150 40 180 26 S230 12 260 8" stroke="#407FEB" strokeWidth="2" fill="none" />
      </svg>
      <p className="mt-2 text-[10px] text-slate-400">ケアと昼寝の合計から算出された、予防できた損失</p>
    </div>
  );
}

// Body check-in screen (public/img/app-body-checkin.svg, from Desktop/body.svg, 393x852), shown as
// is on the tile (transparent background, no phone frame), cropped just below the body map.
export function BodyCheckIn() {
  return (
    <div className="relative h-[452px] w-[260px] overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/app-body-checkin.svg"
        width={393}
        height={852}
        loading="lazy"
        decoding="async"
        alt="Somaのからだのチェックイン画面。からだのイラストの「あたま」「むね」「かた」「おなか」をタップして感覚を選ぶ"
        className="absolute left-0 top-[-48px] h-auto w-full max-w-none"
      />
    </div>
  );
}
