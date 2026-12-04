"use client";
import { useEffect } from "react";

// Japanese line breaking for browsers that ignore `word-break: auto-phrase` (Safari, Firefox).
// globals.css asks for phrase-level breaks, but those browsers break Japanese anywhere, which gives
// "従業 / 員" and a last line of one or two characters ("リセッ / ト。").
//
// This runs once React has hydrated and on every later DOM change (client navigation, reveals).
// It splits each Japanese text node into words with Intl.Segmenter, glues short particles,
// endings and punctuation onto the word before them (roughly a bunsetsu), and puts an invisible
// WORD JOINER (U+2060) between the characters of each phrase. Lines can then break only between
// phrases. The last two phrases of a text are also joined, so a final line never holds only a
// couple of characters. Only the text node's characters change, never the DOM structure, so
// React's references stay valid.
//
// A phrase too long for its line still breaks (overflow-wrap: anywhere in globals.css).

const WJ = "⁠";
const JA = /[぀-ヿ㐀-鿿＀-￯]/; // kana, kanji, full-width forms
const HIRAGANA = /^[぀-ゟー]+$/;
const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "CODE", "PRE", "NOSCRIPT", "SVG"]);
const MAX_PHRASE = 10; // longer than this and a phrase is left breakable inside

let segmenter;

function joinChars(s) {
  return Array.from(s).join(WJ);
}

function process(node) {
  const text = node.nodeValue;
  if (!text || text.length < 4 || text.includes(WJ) || !JA.test(text)) return;

  // Words -> phrases: a segment that is punctuation, or short hiragana (particles/endings such
  // as を, は, ます, して), attaches to the phrase before it.
  const phrases = [];
  for (const { segment, isWordLike } of segmenter.segment(text)) {
    const prev = phrases[phrases.length - 1];
    const attach = prev && !/\s$/.test(prev) && !/^\s/.test(segment) && (!isWordLike || (HIRAGANA.test(segment) && segment.length <= 3));
    if (attach) phrases[phrases.length - 1] = prev + segment;
    else phrases.push(segment);
  }

  // Keep the end together: the last two phrases form one unit (unless that's very long).
  if (phrases.length >= 2) {
    const tail = phrases[phrases.length - 2] + phrases[phrases.length - 1];
    if (Array.from(tail).length <= 12 && !/\s/.test(tail)) phrases.splice(-2, 2, tail);
  }

  const out = phrases.map((p) => (JA.test(p) && !/\s/.test(p) && Array.from(p).length <= MAX_PHRASE + 2 ? joinChars(p) : p)).join("");
  if (out !== text) node.nodeValue = out;
}

function walk(root) {
  if (root.nodeType === Node.TEXT_NODE) {
    if (!skipped(root.parentElement)) process(root);
    return;
  }
  if (root.nodeType !== Node.ELEMENT_NODE || skipped(root)) return;
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (skipped(n.parentElement) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  let n;
  while ((n = tw.nextNode())) process(n);
}

function skipped(el) {
  for (let e = el; e; e = e.parentElement) {
    if (SKIP.has(e.tagName.toUpperCase()) || e.isContentEditable || e.classList?.contains("rv-chars") || e.hasAttribute?.("data-no-jabreak")) return true;
  }
  return false;
}

export default function JaLineBreak() {
  useEffect(() => {
    if (typeof Intl === "undefined" || !Intl.Segmenter) return;
    if (window.CSS?.supports?.("word-break", "auto-phrase") && !window.__forceJaBreak) return; // Chrome/Edge do it natively
    segmenter = new Intl.Segmenter("ja", { granularity: "word" });

    walk(document.body);

    let queued = [];
    let raf = 0;
    const mo = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => queued.push(n));
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          const nodes = queued;
          queued = [];
          nodes.forEach((n) => n.isConnected && walk(n));
        });
    });
    // childList only: our own edits are characterData changes, so they don't re-trigger this.
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
