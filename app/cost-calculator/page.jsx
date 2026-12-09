import { images } from "@/lib/data";
import { outsourcedRange } from "@/lib/calculator";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CostCalculator from "@/components/CostCalculator";
import FaqList from "@/components/FaqList";
import CTA from "@/components/CTA";
import { pageMeta, siteUrl } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Medical Billing Cost Calculator",
  description:
    "Estimate what in-house medical billing costs your practice and compare it with typical outsourced billing fees.",
  path: "/cost-calculator",
});

const faqs = [
  {
    q: "How do medical billing companies charge?",
    a: `Most charge a percentage of the payments they collect for you. Published rates usually fall between ${outsourcedRange.low}% and ${outsourcedRange.high}% of collections. Some charge a fixed monthly fee or a fee per claim instead.`,
  },
  {
    q: "Why does the rate vary so much?",
    a: "Specialty, claim volume, payer mix and the services included all change the work involved. A practice with complex coding or many small claims usually sees a different rate than one with fewer, larger claims.",
  },
  {
    q: "What does in-house billing really cost?",
    a: "Salaries are only part of it. Benefits, payroll taxes, software, clearinghouse fees, statements, training and cover for time off all add up, along with revenue lost to denials that are never worked.",
  },
  {
    q: "Is this a quote from APEX?",
    a: "No. The calculator uses typical industry figures. For an exact quote, schedule a consultation and we will look at your specialty, volume and the services you need.",
  },
];

export default function CostCalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Medical Billing Cost Calculator",
    url: `${siteUrl}/cost-calculator`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        eyebrow="Cost calculator"
        title="What does your billing cost?"
        lead="Estimate the full cost of billing in-house and compare it with typical outsourced billing fees."
        image={images.laptopCharts}
        crumb="Cost Calculator"
      />
      <section className="section">
        <div className="container">
          <Reveal>
            <CostCalculator />
          </Reveal>
        </div>
      </section>
      <section className="section section--gray">
        <div className="container split split--top">
          <Reveal>
            <span className="eyebrow">Pricing questions</span>
            <h2 className="h2" style={{ margin: "20px 0 24px" }}>
              How billing costs work.
            </h2>
            <p className="lead">The questions practices ask most when comparing in-house and outsourced billing.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <FaqList items={faqs} />
          </Reveal>
        </div>
      </section>
      <CTA
        title="Get a quote built for your practice."
        text="Tell us about your specialty, volume and current setup. We’ll explain what we would handle and what it would cost."
      />
    </>
  );
}
