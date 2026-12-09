import { notFound } from "next/navigation";
import { locationPages } from "@/lib/locations";
import { locationDetails } from "@/lib/locationDetails";
import { pageMeta, siteUrl, siteName, fitDescription } from "@/lib/seo";
import ServiceLayout from "@/components/ServiceLayouts";

export const dynamicParams = false;

export function generateStaticParams() {
  return locationPages.map((l) => ({ slug: l.slug }));
}

const find = (slug) => locationPages.find((l) => l.slug === slug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const l = find(slug);
  const d = locationDetails[slug];
  if (!l || !d) return {};
  return pageMeta({
    title: `Medical Billing Services in ${l.name}`,
    description: fitDescription(d.lead, `${siteName} is a New York-based medical billing company.`),
    path: `/locations/${l.slug}`,
  });
}

export default async function LocationPage({ params }) {
  const { slug } = await params;
  const l = find(slug);
  const base = locationDetails[slug];
  if (!l || !base) notFound();

  const service = {
    slug: l.slug,
    icon: l.icon,
    title: l.name,
    short: base.lead,
    body: `Payers, state programs and injury-related billing rules differ from place to place. Below are the areas of ${l.name} where we support practices. Ask us about yours.`,
    points: l.areas,
  };
  const d = {
    ...base,
    image: l.image,
    steps: base.diffs,
    faqs: [
      ...base.faqs,
      {
        q: `Do you support practices in ${l.name}?`,
        a: `Yes. We are based in New York and serve practices across the United States, including ${l.areas.slice(0, 3).join(", ")}. Ask us about your practice and we will tell you plainly how we would approach it.`,
      },
    ],
  };

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Medical billing services in ${l.name}`,
      serviceType: "Medical billing",
      description: base.intro,
      areaServed: l.name,
      url: `${siteUrl}/locations/${l.slug}`,
      provider: { "@type": "ProfessionalService", name: siteName, url: siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Locations", item: `${siteUrl}/locations` },
        { "@type": "ListItem", position: 3, name: l.name, item: `${siteUrl}/locations/${l.slug}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceLayout service={service} d={d} kind="location" />
    </>
  );
}
