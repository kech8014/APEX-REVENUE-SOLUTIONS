import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { audiences, images, videos } from "@/lib/data";
import { specialtyPages } from "@/lib/specialties";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import VideoCard from "@/components/VideoCard";
import CTA from "@/components/CTA";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Who We Serve",
  description:
    "Medical billing and revenue cycle support for independent physicians, medical practices and healthcare organizations.",
  path: "/who-we-serve",
});

const challenges = [
  { title: "Rising denials", text: "Payer rules change constantly, and denials that aren’t worked become lost revenue." },
  { title: "Aging receivables", text: "Balances age past timely-filing limits when follow-up is inconsistent." },
  { title: "Staffing gaps", text: "Turnover and leave leave billing work unattended at the worst moments." },
  { title: "Limited visibility", text: "Without clear reporting, it’s hard to know what’s working and what isn’t." },
];

export default function WhoWeServePage() {
  return (
    <>
      <PageHero
        eyebrow="Who we serve"
        title="Support that fits your practice."
        lead="From solo physicians to multi-location groups, we adapt to your specialty, payer mix and the systems you already use."
        image={images.consult}
        crumb="Who We Serve"
      />

      <section className="section">
        <div className="container">
          <div className="cards">
            {audiences.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.08}>
                <VideoCard {...a} image={images[a.image]} video={videos[a.video]} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container">
          <SectionHead eyebrow="Common challenges" title="The problems we are brought in to solve.">
            Most practices come to us when billing has become a source of stress instead of a dependable process.
          </SectionHead>
          <div className="values">
            {challenges.map((c, i) => (
              <Reveal className="value" key={c.title} delay={i * 0.08}>
                <span className="index teal">{String(i + 1).padStart(2, "0")}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Specialties" title="Specialty-aware billing.">
            Each specialty has its own coding patterns, payer rules and documentation requirements. Choose yours to see
            the practice types we are prepared to support — and ask us about any we haven’t listed.
          </SectionHead>
          <Reveal>
            <ul className="tags tags--links">
              {specialtyPages.map((s, i) => (
                <li key={s.slug}>
                  <Link href={`/specialties/${s.slug}`}>
                    {s.name}
                    <span>{String(i + 1).padStart(2, "0")}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <p style={{ marginTop: 28 }}>
              <Link href="/specialties" className="btn">
                See billing by specialty <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      <CTA />
    </>
  );
}
