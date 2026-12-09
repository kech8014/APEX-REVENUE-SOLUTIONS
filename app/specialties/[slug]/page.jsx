import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { images, services } from "@/lib/data";
import { specialtyPages } from "@/lib/specialties";
import { pageMeta, siteUrl, siteName } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import CTA from "@/components/CTA";
import ServiceTiles from "@/components/ServiceTiles";

export const dynamicParams = false;

export function generateStaticParams() {
  return specialtyPages.map((s) => ({ slug: s.slug }));
}

const find = (slug) => specialtyPages.find((s) => s.slug === slug);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = find(slug);
  if (!s) return {};
  return pageMeta({
    title: `Medical Billing for ${s.name} Practices`,
    description: `Medical billing, claims, denial management and A/R follow-up for ${s.name.toLowerCase()} practices. ${siteName} serves physicians from New York across the US.`,
    path: `/specialties/${s.slug}`,
  });
}

export default async function SpecialtyPage({ params }) {
  const { slug } = await params;
  const s = find(slug);
  if (!s) notFound();

  const picture = images[s.image] || images.physicianLaptop;
  const others = specialtyPages.filter((o) => o.slug !== s.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Medical billing for ${s.name} practices`,
      serviceType: `${s.name} medical billing`,
      description: `Medical billing and revenue cycle support for ${s.name.toLowerCase()} practices.`,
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
      <PageHero
        eyebrow="Specialties"
        title={s.name}
        lead={`Medical billing and revenue cycle support for ${s.name.toLowerCase()} practices.`}
        image={picture}
        crumb={s.name}
      />

      <section className="section">
        <div className="container split">
          <Reveal className="media media--wide media--mono media--wipe">
            <img src={picture} alt={`${s.name} medical billing`} loading="lazy" />
          </Reveal>
          <Reveal delay={0.1}>
            <span className="service-block__icon" style={{ marginBottom: 20 }}>
              <Icon name={s.icon} size={26} />
            </span>
            <span className="eyebrow" style={{ display: "block" }}>Specialty-aware billing</span>
            <h2 className="h2" style={{ margin: "20px 0 24px" }}>Billing for {s.name.toLowerCase()}.</h2>
            <p className="lead">
              Each specialty has its own coding patterns, payer rules and documentation requirements. Below are the
              kinds of {s.name.toLowerCase()} practices we are prepared to support. Ask us about yours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Practice types</span>
            <h2 className="h2" style={{ margin: "20px 0 40px" }}>Where we can help.</h2>
          </Reveal>
          <Reveal>
            <ul
              className="check-list"
              style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", columnGap: 56, marginTop: 0 }}
            >
              {s.types.map((t) => (
                <li key={t}>
                  <Check size={18} aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">What we handle</span>
            <h2 className="h2" style={{ margin: "20px 0 0" }}>
              The full revenue cycle for {s.name.toLowerCase()}.
            </h2>
          </Reveal>
        </div>
      </section>
      <section className="service-tiles-wrap" style={{ marginTop: 0, paddingTop: 40, paddingBottom: 72 }}>
        <div className="container">
          <ServiceTiles pages />
        </div>
      </section>

      <section className="section section--gray">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Other specialties</span>
            <h2 className="h2" style={{ margin: "20px 0 40px" }}>More specialties we support.</h2>
          </Reveal>
          <Reveal>
            <ul className="tags tags--links">
              {others.map((o, i) => (
                <li key={o.slug}>
                  <Link href={`/specialties/${o.slug}`}>
                    {o.name}
                    <span>{String(i + 1).padStart(2, "0")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CTA
        showServicesLink={false}
        title={`Talk to us about ${s.name.toLowerCase()} billing.`}
        text="Start with a consultation. We’ll review how your revenue cycle runs today and recommend where support will make the biggest difference."
      />
    </>
  );
}
