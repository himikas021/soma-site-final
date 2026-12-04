"use client";
import { useEffect, useRef, useState } from "react";
import Rv from "./Rv";
import SectionHeading, { SUBHEAD, SUBHEAD_EN } from "./SectionHeading";

// Somaのテクノロジー section (研究 page; was "TECHNOLOGY × THERAPY"). Layout modelled on daico.co.jp's 技術紹介 block:
// a large faceted image shape on the left (here a long leaf leaning right, cut into facets along its
// veins; photos in calm, low-contrast palette tints) and, on the right, the heading at the top then
// the four pillars, over a soft white arc.
//  - Desktop: the leaf is sticky while the pillars scroll past; the pillar in the middle of the
//    screen picks which image set the leaf shows. It also auto-advances every 5 s, so the images
//    keep changing on mobile (where the leaf sits above the text) and while the reader pauses.
//  - The photos inside hold still; image changes ripple across the facets with a small stagger.
//    While sticky, the leaf fills the screen height (top to bottom).
//
// Images: one array per pillar; facets cycle through it (2-3 photos per pillar, like daico).
// Photos are greyscale and recoloured with that pillar's TINTS (colour blend), so the leaf's
// palette sits over every image. null = soft gradient placeholder.
// public/img/leaf/*.webp are the voices photos with the grey look baked in (grayscale, brightness
// 1.15, contrast 0.8, i.e. y = 0.92x + 25.5): a live CSS filter on 8 facets made swaps stutter.
const LEAF_IMAGES = [
  ["/img/leaf/v05.webp", "/img/leaf/v03.webp", "/img/leaf/v07.webp"], // 01 いまの自分の状態に、気づける
  ["/img/leaf/v02.webp", "/img/leaf/v04.webp", "/img/leaf/v08.webp"], // 02 つらいと感じたら、その場ですぐケア
  ["/img/leaf/v06.webp", "/img/leaf/v12.webp", "/img/leaf/v11.webp"], // 03 スマホにかざすだけ
  ["/img/leaf/v10.webp", "/img/leaf/v01.webp", "/img/leaf/v09.webp"], // 04 チームの元気がわかる
];
// Where the main face sits in each photo: [x, y] as fractions of the photo, plus the photo's aspect
// (width / height). Each facet places its photo so this face lands on the facet's visible centre.
const FACES = {
  v01: [0.6, 0.3, 1.5], v02: [0.73, 0.4, 1.5], v03: [0.58, 0.31, 1.25], v04: [0.33, 0.33, 1.5],
  v05: [0.63, 0.33, 1.5], v06: [0.37, 0.28, 1.5], v07: [0.62, 0.28, 1.373], v08: [0.31, 0.27, 1.5],
  v09: [0.82, 0.34, 1.5], v10: [0.26, 0.4, 1.5], v11: [0.69, 0.3, 1.5], v12: [0.64, 0.26, 1.5],
};
const LEAF_AR = 1.5; // leaf box height / width (aspect-[2/3])
// Colour overlay per pillar (brand palette), blended in "color" mode over the greyscale photos.
const TINTS = [
  ["#3FCFCB", "#E8F59A"],
  ["#5CC2E6", "#3FCFCB"],
  ["#3FCFCB", "#7CC8EC"],
  ["#6C9FF0", "#3FCFCB"],
];
// Placeholder palettes, one per pillar (palette colours only).
const PALETTES = [
  ["#E3F5F4", "#FBFF8C"],
  ["#DDF3FA", "#62C9C8"],
  ["#F5FBFC", "#67C1E3"],
  ["#E6F0FD", "#1ECDCA"],
];

const PILLARS = [
  {
    en: "Notice how you're really doing.",
    t: "いまの自分の状態に、気づける",
    d: "日々の微細な体調チェックや呼吸のリズムから、交感神経の過度な高ぶりを検知。専門的な診断ではなく、今の状態に合わせた「3分間の身体リセット」をやさしく提案し、副交感神経（休息・回復モード）への切り替えを促します。",
  },
  {
    en: "Care in the moment, in just a few minutes.",
    t: "つらいと感じたら、その場ですぐケア",
    d: "週に1度のカウンセリングを待つのではなく、ストレスを感じたその瞬間に3〜5分で完了するソマティック・ケアを提供。Spotifyと連携した音響ニューロモジュレーション（音楽同期）と微細な動きを組み合わせ、脳と体の緊張を即座に解きほぐします。",
  },
  {
    en: "Just tap a token. No typing.",
    t: "スマホにかざすだけ。入力はいりません",
    d: "メンタルヘルスアプリの最大の障壁である「画面疲れ」や「手動記録のストレス」を解消。感情に合わせた手触りのNFCトークンをスマートフォンにかざすだけで、文字入力なしで今の気分に合ったケアが自動的にスタートします。",
  },
  {
    en: "Team insights, personal privacy.",
    t: "個人は守りながら、チームの元気がわかる",
    d: "個人のチェックインデータは完全に匿名化され、部署ごとの「活力スコア」や「回復傾向」として集計されます。従業員のプライバシーを厳格に守りながら、組織全体のバーンアウト（燃え尽き症候群）の予兆を早期に把握できます。",
  },
];

// Facets in % of the leaf's box: the midrib runs down the centre, side veins rise toward the edges.
// Each facet has a light wash (faceted-crystal look), `c`: the centre of its visible part, `p`: which
// of the pillar's photos it shows, and `face`: true = that photo's face is centred here (each face
// appears once per leaf, in the three big middle facets); false = a face-free part of the photo.
const FACETS = [
  { poly: "0% 0%, 50% 0%, 50% 35%, 0% 20%", pan: [-4, -3, 3, 2], dur: 17, wash: 0.22, p: 1, face: false, c: [0.38, 0.2], ang: 150 },
  { poly: "50% 0%, 100% 0%, 100% 5%, 50% 22%", pan: [3, -2, -3, 3], dur: 19, wash: 0.08, p: 2, face: false, c: [0.57, 0.1], ang: 210 },
  { poly: "50% 22%, 100% 5%, 100% 35%, 50% 50%", pan: [-3, 3, 4, -2], dur: 21, wash: 0.0, p: 0, face: true, c: [0.67, 0.3], ang: 200 },
  { poly: "0% 20%, 50% 35%, 50% 62%, 0% 50%", pan: [4, 2, -3, -3], dur: 18, wash: 0.12, p: 1, face: true, c: [0.33, 0.43], ang: 130 },
  { poly: "50% 50%, 100% 35%, 100% 68%, 50% 75%", pan: [-2, -4, 3, 3], dur: 23, wash: 0.18, p: 2, face: true, c: [0.7, 0.58], ang: 230 },
  { poly: "0% 50%, 50% 62%, 50% 88%, 0% 85%", pan: [3, -3, -4, 2], dur: 20, wash: 0.04, p: 0, face: false, c: [0.33, 0.71], ang: 120 },
  { poly: "50% 75%, 100% 68%, 100% 100%, 50% 100%", pan: [-4, 2, 2, -4], dur: 22, wash: 0.1, p: 1, face: false, c: [0.62, 0.83], ang: 250 },
  { poly: "0% 85%, 50% 88%, 50% 100%, 0% 100%", pan: [2, 3, -3, -2], dur: 16, wash: 0.26, p: 2, face: false, c: [0.44, 0.92], ang: 100 },
];

// Photo layer for a facet: sized to the leaf's height (light zoom, keeps the photo's aspect) and
// shifted so the photo's face (or, on face-free facets, a face-free point) lands on the facet's
// visible centre. Greyscale; tinted above.
function photoStyle(src, f) {
  const [fx, fy, ar] = FACES[src.match(/v\d+/)?.[0]] ?? [0.5, 0.35, 1.5];
  const w = LEAF_AR * ar; // photo width in leaf widths (height = 1 leaf height)
  // Face facets centre the face; the others centre a point low in the photo and to the side of the
  // face (bodies, hands, desks, room), where faces don't sit.
  const px = f.face ? fx : fx < 0.5 ? fx + 0.3 : fx - 0.3;
  const py = f.face ? fy : 0.8;
  return {
    left: `${(f.c[0] - px * w) * 100}%`,
    top: `${(f.c[1] - py) * 100}%`,
    width: `${w * 100}%`,
    height: "100%",
    backgroundImage: `url(${src})`,
    backgroundSize: "100% 100%",
  };
}

// Placeholder gradient (used only when a pillar has no photo).
function facetBg(set, f, i) {
  const [a, b] = PALETTES[set];
  return {
    backgroundImage: `radial-gradient(60% 50% at ${30 + (i * 17) % 50}% ${20 + (i * 23) % 60}%, rgba(255,255,255,0.75), rgba(255,255,255,0) 70%), linear-gradient(${f.ang}deg, ${a}, ${b})`,
  };
}

// Only the set fading in and the one fading out are painted (not all four): fewer clipped,
// blended layers to repaint on each change.
function Leaf({ active }) {
  const [prev, setPrev] = useState(null);
  const last = useRef(active);
  useEffect(() => {
    if (last.current === active) return;
    setPrev(last.current);
    last.current = active;
    const t = setTimeout(() => setPrev(null), 1400 + FACETS.length * 70 + 100);
    return () => clearTimeout(t);
  }, [active]);
  return (
    // Sized from the window height so, while sticky, the long 2:3 leaf (tilted 8° ≈ 1.62 × width tall)
    // runs the full screen height; the stem may dip below the bottom edge. Held still: no float.
    <div className="relative mx-auto w-full" style={{ maxWidth: "min(720px, calc(100svh * 0.64))" }}>
      {/* Leaf outline as a 0..1 clip path, so the shape scales with the box. */}
      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <clipPath id="soma-leaf" clipPathUnits="objectBoundingBox">
            <path d="M0.5,0 C0.84,0.1 1,0.37 0.94,0.6 C0.88,0.82 0.68,0.95 0.5,1 C0.33,0.95 0.13,0.83 0.07,0.6 C0.01,0.37 0.17,0.1 0.5,0 Z" />
          </clipPath>
        </defs>
      </svg>
      {/* Background leaf: same outline, tilted the opposite way, pale and translucent, overlapping the
          main leaf from the lower left. z-0 (main leaf is z-10), so it always sits behind. */}
      <div aria-hidden className="pointer-events-none absolute left-[-30%] top-[16%] z-0 w-[80%] -rotate-[24deg]">
        <div className="relative aspect-[4/5] w-full opacity-50" style={{ clipPath: "url(#soma-leaf)", WebkitClipPath: "url(#soma-leaf)" }}>
          <div className="absolute inset-0 bg-[linear-gradient(160deg,#E3F5F4_0%,#BFE6EE_50%,#E9F7D2_100%)]" />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <g stroke="#fff" strokeOpacity="0.9" strokeWidth="2" fill="none" strokeLinecap="round">
              <path d="M50 0 L50 100" vectorEffect="non-scaling-stroke" />
              <path d="M50 22 L100 5 M50 50 L100 35 M50 75 L100 68 M50 35 L0 20 M50 62 L0 50 M50 88 L0 85" vectorEffect="non-scaling-stroke" />
            </g>
          </svg>
        </div>
      </div>
      <div className="relative z-10 rotate-[8deg]">
        <div
          role="img"
          aria-label={`画像 ${active + 1} / ${PILLARS.length}（${PILLARS[active].t}）`}
          className="relative aspect-[2/3] w-full"
          style={{ clipPath: "url(#soma-leaf)", WebkitClipPath: "url(#soma-leaf)" }}
        >
          {FACETS.map((f, i) => (
            <div key={i} className="absolute inset-0 overflow-hidden" style={{ clipPath: `polygon(${f.poly})` }}>
              {PALETTES.map((_, s) => (
                <div
                  key={s}
                  className="absolute inset-0 transition-opacity duration-[1400ms] ease-out"
                  style={{
                    ...(LEAF_IMAGES[s][f.p % LEAF_IMAGES[s].length] ? null : facetBg(s, f, i)),
                    opacity: s === active ? 1 : 0,
                    // idle sets aren't painted at all; they stay mounted so the next fade-in runs
                    visibility: s === active || s === prev ? "visible" : "hidden",
                    transitionDelay: `${i * 70}ms`,
                    isolation: "isolate",
                    willChange: "opacity",
                  }}
                >
                  {LEAF_IMAGES[s][f.p % LEAF_IMAGES[s].length] && (
                    <>
                      {/* greyscale photo on its own layer (a filter on the parent would grey the tint too) */}
                      <div className="absolute" style={photoStyle(LEAF_IMAGES[s][f.p % LEAF_IMAGES[s].length], f)} />
                      {/* leaf colours over the photo: recolour, then a soft pale veil */}
                      <div className="absolute inset-0" style={{ background: `linear-gradient(${f.ang}deg, ${TINTS[s][0]}, ${TINTS[s][1]})`, mixBlendMode: "color", opacity: 0.95 }} />
                      <div className="absolute inset-0" style={{ background: `linear-gradient(${f.ang}deg, ${PALETTES[s][0]}, ${PALETTES[s][1]})`, opacity: 0.22 }} />
                    </>
                  )}
                </div>
              ))}
              {/* Light wash per facet: gives the crystal-like faceting */}
              <div className="absolute inset-0 bg-white" style={{ opacity: f.wash * 0.55 }} />
            </div>
          ))}
          {/* Airy fade toward the lower edge, so the leaf melts into the page (calmer, like daico) */}
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(195deg,rgba(255,255,255,0)_45%,rgba(255,255,255,0.6)_100%)]" />
          {/* Veins: thin white lines between the facets */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
            <g stroke="#fff" strokeOpacity="0.85" strokeWidth="2.5" vectorEffect="non-scaling-stroke" fill="none" strokeLinecap="round">
              <path d="M50 0 L50 100" vectorEffect="non-scaling-stroke" />
              <path d="M50 22 L100 5 M50 50 L100 35 M50 75 L100 68" vectorEffect="non-scaling-stroke" />
              <path d="M50 35 L0 20 M50 62 L0 50 M50 88 L0 85" vectorEffect="non-scaling-stroke" />
            </g>
          </svg>
        </div>
        {/* Stem */}
        <svg viewBox="0 0 40 60" className="absolute left-1/2 top-full h-12 w-8 -translate-x-1/2 -translate-y-1" aria-hidden>
          <path d="M20 0 C20 22 16 40 6 58" stroke="#62C9C8" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      </div>
      {/* Placeholder label (remove once LEAF_IMAGES has photos) */}
      {LEAF_IMAGES[active].every((s) => !s) && (
        <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center">
          <span className="rounded-full bg-white/85 px-4 py-1.5 text-[12px] tracking-[0.12em] text-slate-500 shadow-soft backdrop-blur">
            Image Placeholder　0{active + 1} / 0{PILLARS.length}
          </span>
        </div>
      )}
    </div>
  );
}

export default function TechTherapy() {
  const [active, setActive] = useState(0);
  const refs = useRef([]);
  const lastScrollPick = useRef(0);

  // Decode every leaf photo before the section comes into view, so a change never waits on a
  // download or decode mid-fade.
  const sectionRef = useRef(null);
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        LEAF_IMAGES.flat().filter(Boolean).forEach((src) => {
          const img = new Image();
          img.decoding = "async";
          img.src = src;
          img.decode?.().catch(() => {});
          (window.__leafImgs ||= []).push(img); // keep a reference so the decoded image stays cached
        });
      },
      { rootMargin: "1500px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pillar in the middle band of the viewport wins.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setActive(Number(e.target.dataset.i));
            lastScrollPick.current = Date.now();
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // Auto-advance, but never right after the reader scrolled to a pillar.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (Date.now() - lastScrollPick.current < 5000) return;
      setActive((a) => (a + 1) % PILLARS.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section ref={sectionRef} id="technology" className="relative scroll-mt-28 overflow-x-clip pt-24">
      {/* Soft white arc sweeping behind the text (daico's curved band) */}
      <div aria-hidden className="pointer-events-none absolute -right-[25%] top-[4%] h-[620px] w-[95%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,255,255,0.9),rgba(255,255,255,0.6)_65%,rgba(255,255,255,0))]" />
      <div className="relative mx-auto grid max-w-[1280px] gap-14 px-3 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12">
        {/* Leaf: large, sticky, starting level with the heading */}
        <div className="order-2 px-4 pb-8 lg:order-1 lg:px-0 lg:pb-0">
          <div className="lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:items-center">
            <Leaf active={active} />
          </div>
        </div>

        <div className="order-1 px-5 md:px-10 lg:order-2 lg:px-5 lg:pt-6">
          {/* Section heading in the site-wide ABOUT SOMA style, at the top of the text column (daico) */}
          <SectionHeading eyebrow="TECHNOLOGY" title="Somaのテクノロジー" nowrap titleClassName="mt-3 text-[28px] leading-[1.2] md:mt-4 md:text-[40px] lg:text-[36px] xl:text-[42px]" className="!px-0" />
          <Rv type="fade" className="mt-10 md:mt-14">
            <h3 className={SUBHEAD}>
              むずかしい操作は、いりません。
              <br />
              忙しい毎日でも続けられるケアを。
            </h3>
            <p className={`mt-2 ${SUBHEAD_EN}`}>Simple technology, so care fits into your workday.</p>
            <p className="mt-8 text-[15px] leading-[2.1] tracking-[0.06em] text-slate-600 md:text-[16px]">
              最新のデジタルセラピューティクス（DTx）と身体感覚へのアプローチを融合。画面疲れや入力の手間をなくし、日々の業務の中で自然に自律神経を整える仕組みを構築しました。
            </p>
          </Rv>

          <ol className="mt-16 space-y-14 md:mt-20 md:space-y-20">
            {PILLARS.map((p, i) => (
              <li key={p.t} ref={(el) => (refs.current[i] = el)} data-i={i}>
                <Rv type="fade">
                  <article className={`border-l-2 pl-6 transition-colors duration-500 md:pl-8 ${i === active ? "border-[#1ECDCA]" : "border-slate-900/[0.08]"}`}>
                    <p className="text-[13px] tracking-[0.2em] text-slate-400">0{i + 1}</p>
                    <h4 className={`mt-2 ${SUBHEAD}`}>{p.t}</h4>
                    <p className={`mt-2 ${SUBHEAD_EN}`}>{p.en}</p>
                    <p className="mt-4 text-[15px] leading-[2.1] tracking-[0.06em] text-slate-600">{p.d}</p>
                  </article>
                </Rv>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
