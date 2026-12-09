import { siteUrl } from "@/lib/seo";
import { services } from "@/lib/data";
import { specialtyPages } from "@/lib/specialties";
import { locationPages } from "@/lib/locations";

const pages = [
  { path: "/", priority: 1.0 },
  { path: "/services", priority: 0.9 },
  { path: "/who-we-serve", priority: 0.8 },
  { path: "/process", priority: 0.7 },
  { path: "/about", priority: 0.7 },
  { path: "/faq", priority: 0.7 },
  { path: "/contact", priority: 0.8 },
  { path: "/cost-calculator", priority: 0.7 },
  { path: "/privacy", priority: 0.2 },
  ...services.map((s) => ({ path: `/services/${s.slug}`, priority: 0.8 })),
  { path: "/specialties", priority: 0.8 },
  ...specialtyPages.map((s) => ({ path: `/specialties/${s.slug}`, priority: 0.7 })),
  { path: "/locations", priority: 0.8 },
  ...locationPages.map((l) => ({ path: `/locations/${l.slug}`, priority: 0.7 })),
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
