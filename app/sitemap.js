import { SITE_URL, ROUTES } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap() {
  return ROUTES.map((path) => ({
    url: `${SITE_URL}${path === "/" ? "" : path}`,
    changeFrequency: path.startsWith("/resources/news") ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/resources") ? 0.6 : 0.8,
  }));
}
