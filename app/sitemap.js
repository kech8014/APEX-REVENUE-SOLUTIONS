import { siteUrl } from "@/lib/seo";

const pages = [
  { path: "/", priority: 1.0 },
  { path: "/services", priority: 0.9 },
  { path: "/who-we-serve", priority: 0.8 },
  { path: "/process", priority: 0.7 },
  { path: "/about", priority: 0.7 },
  { path: "/faq", priority: 0.7 },
  { path: "/contact", priority: 0.8 },
  { path: "/privacy", priority: 0.2 },
];

export default function sitemap() {
  const lastModified = new Date();
  return pages.map((p) => ({
    url: `${siteUrl}${p.path === "/" ? "" : p.path}`,
    lastModified,
    changeFrequency: p.path === "/privacy" ? "yearly" : "monthly",
    priority: p.priority,
  }));
}
