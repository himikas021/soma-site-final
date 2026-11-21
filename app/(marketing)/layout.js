import Header from "@/components/Header";
import ChatWidget from "@/components/ChatWidget";
import Footer from "@/components/Footer";

export default function MarketingLayout({ children }) {
  return (
    <>
      {/* Zero-height sticky rail: header floats over content so the glass blurs what scrolls beneath */}
      <div className="sticky top-0 z-50 h-0">
        <Header />
      </div>
      <main className="bg-soma-mist">{children}</main>
      <Footer />
      <ChatWidget />
    </>
  );
}
