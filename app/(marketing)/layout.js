import Header from "@/components/Header";
import ChatWidget from "@/components/ChatWidget";
import Footer from "@/components/Footer";

export default function MarketingLayout({ children }) {
  return (
    <>
      {/* Zero-height sticky rail: header floats over content so the glass blurs what scrolls beneath.
          z-[70] sits above ChatWidget (z-[60]) so the open mobile menu and its scrim cover the mascot. */}
      <div className="sticky top-0 z-[70] h-0">
        <Header />
      </div>
      <main className="bg-white">{children}</main>
      <Footer />
      <ChatWidget />
    </>
  );
}
