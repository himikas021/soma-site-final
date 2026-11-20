"use client";
export default function PdfButton() {
  return (
    <button
      onClick={() => window.print()}
      className="print:hidden rounded-md bg-soma-blue px-5 py-3 text-[14px] font-semibold text-white transition hover:brightness-110"
    >
      PDFレポートを出力
    </button>
  );
}
