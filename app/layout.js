import "./globals.css";

export const metadata = {
  title: "Soma | ソマティック・ケアプログラム",
  description: "音楽とマイクロムーブメントで、自律神経に自然な余白を。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body className="font-sans">{children}</body>
    </html>
  );
}
