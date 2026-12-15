// App Store / Google Play download pills (Bearable / muute style: black, white glyph + two-line label).
// Store URLs: null until the app is published. A badge without a URL renders as a non-clickable
// "近日公開" (coming soon) pill, so the page has no dead links.
export const APP_STORE_URL = null;
export const PLAY_STORE_URL = null;

function Badge({ href, small, big, children }) {
  const base = "inline-flex h-[58px] items-center gap-3 rounded-[14px] bg-[#0f1416] pl-4 pr-6 text-white ring-1 ring-white/10 shadow-[0_12px_28px_-14px_rgba(15,20,22,0.6)]";
  const Tag = href ? "a" : "span";
  const props = href
    ? { href, className: `${base} transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_34px_-14px_rgba(15,20,22,0.7)] active:scale-[0.98]` }
    : { "aria-disabled": true, title: "近日公開", className: `${base} cursor-default` };
  if (!href) small = "近日公開";
  return (
    <Tag {...props}>
      {children}
      <span className="flex flex-col leading-none">
        <span className="text-[10px] tracking-[0.04em] text-white/80">{small}</span>
        <span className="mt-1 text-[19px] font-semibold tracking-[0.01em]">{big}</span>
      </span>
    </Tag>
  );
}

export default function StoreBadges({ className = "", center = false }) {
  return (
    <div className={`flex flex-wrap gap-3 ${center ? "justify-center" : ""} ${className}`}>
      <Badge href={APP_STORE_URL} small="App Storeから" big="App Store">
        <svg width="26" height="30" viewBox="0 0 384 512" fill="currentColor" aria-hidden>
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
        </svg>
      </Badge>
      <Badge href={PLAY_STORE_URL} small="Google Playで" big="Google Play">
        <svg width="26" height="28" viewBox="0 0 512 512" aria-hidden>
          <path fill="#34A853" d="M48 59.5v393c0 9 4.5 15.6 11.2 18.9L288 256 59.2 40.6C52.5 43.9 48 50.5 48 59.5z" />
          <path fill="#FBBC04" d="m360.7 328.7-72.7-72.7 72.7-72.7 87.8 50.2c25 14.3 25 37.6 0 51.9z" />
          <path fill="#EA4335" d="M288 256 59.2 471.4c6.3 3.1 14.3 2.8 22-1.6l279.5-141.1z" />
          <path fill="#4285F4" d="M360.7 183.3 81.2 42.2c-7.7-4.4-15.7-4.7-22-1.6L288 256z" />
        </svg>
      </Badge>
    </div>
  );
}
