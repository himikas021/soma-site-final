// Site-wide SEO settings. When the site moves to its own domain, change SITE_URL only:
// canonical links, the sitemap, robots.txt and social-share (OG) tags all derive from it.
export const SITE_URL = "https://soma-site.himika-s021.workers.dev";
export const SITE_NAME = "Soma";
export const DEFAULT_TITLE = "Soma | ソマティック・ケアプログラム";
export const DEFAULT_DESCRIPTION =
  "Somaは、社員の心身をケアし成長を支える、企業向けのソマティック・ケアプログラム。音楽とマイクロムーブメントで、自律神経に自然な余白を。";
// 1200×630 share image (screenshot of the home hero).
export const OG_IMAGE = { url: "/og.jpg", width: 1200, height: 630, alt: "Soma — 企業向けのソマティック・ケアプログラム" };

// Public pages, for the sitemap.
export const ROUTES = [
  "/", "/concept", "/features", "/for-you", "/employers", "/app", "/demo",
  "/resources/evidence", "/resources/news", "/resources/articles",
];

// Per-page metadata: own title + description, canonical URL and matching share tags.
// (A page's openGraph replaces the layout's entirely, so the shared fields are repeated here.)
export function pageMeta({ title, description = DEFAULT_DESCRIPTION, path }) {
  const ogTitle = title ? `${title} | ${SITE_NAME}` : DEFAULT_TITLE;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ja_JP",
      siteName: SITE_NAME,
      url: path,
      title: ogTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, images: [OG_IMAGE.url] },
  };
}
