import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { images, services } from "@/lib/data";
import { pageMeta, siteUrl, siteName } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import CTA from "@/components/CTA";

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

  const others = services.filter((o) => o.slug !== s.slug);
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
      <PageHero
        eyebrow="Services"
        title={s.title}
        lead={s.short}
        image={images.physicianLaptop}
        crumb={s.title}
      />

      <section className="section">
        <div className="container">
          <article className="service-block">
            <Reveal className="service-block__meta">
              <span className="service-block__icon">
                <Icon name={s.icon} size={26} />
              </span>
            </Reveal>
            <Reveal delay={0.06}>
              <h2>{s.title}</h2>
              <p className="lead">{s.body}</p>
            </Reveal>
            <Reveal delay={0.12}>
              <span className="eyebrow">What’s included</span>
              <ul className="check-list" style={{ marginTop: 20 }}>
                {s.points.map((p) => (
                  <li key={p}>
                    <Check size={18} aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </article>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <Reveal>
            <span className="eyebrow">More services</span>
            <h2 className="h2" style={{ margin: "20px 0 24px" }}>
              Part of a complete revenue cycle.
            </h2>
          </Reveal>
          <ul className="check-list">
            {others.map((o) => (
              <li key={o.slug}>
                <ArrowRight size={18} aria-hidden="true" />
                <Link href={`/services/${o.slug}`}>{o.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA
        title={`Talk to us about ${s.title.toLowerCase()}.`}
        text="Start with a consultation. We’ll review how your revenue cycle runs today and recommend where support will make the biggest difference."
      />
    </>
  );
}
