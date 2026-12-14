import { notFound } from "next/navigation";
import { specialtyPages } from "@/lib/specialties";
import { specialtyDetails } from "@/lib/specialtyDetails";
import { specialtyExtras } from "@/lib/specialtyExtras";
import { pageMeta, siteUrl, siteName, fitDescription } from "@/lib/seo";
import ServiceLayout from "@/components/ServiceLayouts";

export const dynamicParams = false;

export function generateStaticParams() {
  return specialtyPages.map((s) => ({ slug: s.slug }));
}

const find = (slug) => specialtyPages.find((s) => s.slug === slug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = find(slug);
  const d = specialtyDetails[slug];
  if (!s || !d) return {};
  const meta = pageMeta({
    title: `${s.name} Billing Services`,
    description: fitDescription(d.lead, `${siteName} supports ${s.name.toLowerCase()} practices from New York across the US.`),
    path: `/specialties/${s.slug}`,
  });
  return { ...meta, title: { absolute: `${s.name} Billing Services | APEX Revenue Solutions` } };
}

export default async function SpecialtyPage({ params }) {
  const { slug } = await params;
  const s = find(slug);
  const base = specialtyDetails[slug];
  if (!s || !base) notFound();

  // Shape the specialty like a service so the shared layouts can render it.
  const service = {
    slug: s.slug,
    icon: s.icon,
    title: s.name,
    heading: `${s.name} Billing Services`,
    short: base.lead,
    body: `Each specialty has its own coding patterns, payer rules and documentation requirements. Below are the kinds of ${s.name.toLowerCase()} practices we are prepared to support. Ask us about yours.`,
    points: s.types,
  };
  const extra = specialtyExtras[slug] || {};
  const d = {
    ...base,
    denials: extra.denials,
    audit: extra.audit,
    image: s.image,
    steps: base.diffs,
    faqs: [
      ...base.faqs,
      ...(extra.faqs || []),
      {
        q: `Which ${s.name.toLowerCase()} practice types can you support?`,
        a: `We are prepared to support ${s.types.length} kinds of ${s.name.toLowerCase()} practices, including ${s.types.slice(0, 3).join("; ")}. Ask us about yours and we will tell you plainly how we would approach it.`,
      },
    ],
  };

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Medical billing for ${s.name} practices`,
      serviceType: `${s.name} medical billing`,
      description: base.intro,
      areaServed: "US",
      url: `${siteUrl}/specialties/${s.slug}`,
      provider: { "@type": "ProfessionalService", name: siteName, url: siteUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: "Specialties", item: `${siteUrl}/specialties` },
        { "@type": "ListItem", position: 3, name: s.name, item: `${siteUrl}/specialties/${s.slug}` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceLayout service={service} d={d} kind="specialty" />
    </>
  );
}
