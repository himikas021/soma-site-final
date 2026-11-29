// `npm run build:static` (NEXT_EXPORT=1) produces a fully static site in out/ for Cloudflare Pages.
// The site has no server features, so a static export is enough. In that mode:
//  - images are served as-is (the Next image optimizer needs a server)
//  - redirects() isn't supported, so the /evidence redirect lives in public/_redirects instead
//  - build + export go to out/ (not .next), so the export never clobbers a running dev server
const isExport = process.env.NEXT_EXPORT === "1";

module.exports = {
  reactStrictMode: true,
  ...(isExport
    ? { output: "export", distDir: "out", images: { unoptimized: true } }
    : {
        // The research page lives under リソース; keep the short /evidence link working.
        async redirects() {
          return [{ source: "/evidence", destination: "/resources/evidence", permanent: true }];
        },
      }),
};
