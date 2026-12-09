import { notFound } from "next/navigation";
import { images, services } from "@/lib/data";
import { pageMeta, siteUrl, siteName } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import CTA from "@/components/CTA";
import ServiceTiles from "@/components/ServiceTiles";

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
    description: `${s.short} ${siteName} serves physicians and independent practices from New York across the US.`,
    path: `/services/${s.slug}`,
  });
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = find(slug);
  if (!s) notFound();

  const picture = {
    "medical-billing": images.paperwork,
    "claims-management": images.laptopCharts,
    "eligibility-verification": images.clinic,
    "denial-management": images.analytics,
    "ar-follow-up": images.office,
    "payment-reconciliation": images.teamTable,
    "revenue-cycle-reporting": images.teamMeeting,
  }[s.slug] || images.physicianLaptop;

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
      <PageHero eyebrow="Services" title={s.title} lead={s.short} image={picture} crumb={s.title} />

      <section className="section">
        <div className="container split">
          <Reveal className="media media--wide media--mono media--wipe">
            <img src={picture} alt={`${s.title} for medical practices`} loading="lazy" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="service-block__icon" style={{ display: "inline-flex", marginBottom: 20 }}>
              <Icon name={s.icon} size={26} />
            </span>
            <span className="eyebrow" style={{ display: "block" }}>How we handle it</span>
            <h2 className="h2" style={{ margin: "20px 0 24px" }}>{s.title}</h2>
            <p className="lead">{s.body}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <Reveal>
            <span className="eyebrow">What’s included</span>
            <h2 className="h2" style={{ margin: "20px 0 40px" }}>
              Everything covered, nothing left in a queue.
            </h2>
          </Reveal>
          <div className="pillars">
            {s.points.map((p, i) => (
              <Reveal className="pillar spotlight" key={p} delay={i * 0.08}>
                <span className="pillar__label">{String(i + 1).padStart(2, "0")} — Included</span>
                <h3>{p}</h3>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">More services</span>
            <h2 className="h2" style={{ margin: "20px 0 0" }}>
              Part of a complete revenue cycle.
            </h2>
          </Reveal>
        </div>
      </section>

      <section className="service-tiles-wrap" style={{ marginTop: 0, paddingTop: 40, paddingBottom: 72 }}>
        <div className="container">
          <ServiceTiles pages exclude={[s.slug]} />
        </div>
      </section>

      <CTA
        title={`Talk to us about ${s.title.toLowerCase()}.`}
        text="Start with a consultation. We’ll review how your revenue cycle runs today and recommend where support will make the biggest difference."
      />
    </>
  );
}
