import { notFound } from "next/navigation";
import { services } from "@/lib/data";
import { serviceDetails } from "@/lib/serviceDetails";
import ServiceLayout from "@/components/ServiceLayouts";
import { pageMeta, siteUrl, siteName, fitDescription } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

function find(slug) {
  return services.find((s) => s.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = find(slug);
  if (!s) return {};
  return pageMeta({
    title: `${s.title} for Medical Practices`,
    description: fitDescription(s.short, `${siteName} serves physicians and independent practices from New York across the US.`),
    path: `/services/${s.slug}`,
  });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = find(slug);
  const d = serviceDetails[slug];
  if (!s || !d) notFound();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.title,
      description: s.body,
      serviceType: s.title,
      areaServed: "US",
      url: `${siteUrl}/services/${s.slug}`,
      provider: { "@type": "ProfessionalService", name: siteName, url: siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
        { "@type": "ListItem", position: 3, name: s.title, item: `${siteUrl}/services/${s.slug}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceLayout service={s} d={d} />
    </>
  );
}
