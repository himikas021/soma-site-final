"use client";
import { BTN_PRIMARY } from "@/components/buttons";
export default function PdfButton() {
  return (
    <button
      onClick={() => window.print()}
      className={`print:hidden inline-flex h-12 px-6 text-[14px] ${BTN_PRIMARY}`}
    >
      PDFレポートを出力
    </button>
  );
}
