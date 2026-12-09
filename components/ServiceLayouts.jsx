import { Check } from "lucide-react";
import { images } from "@/lib/data";
import PageHero from "./PageHero";
import Reveal from "./Reveal";
import Icon from "./Icon";
import CTA from "./CTA";
import FaqList from "./FaqList";
import ServiceTiles from "./ServiceTiles";

const num = (i) => String(i + 1).padStart(2, "0");

function Included({ service, columns = "repeat(auto-fit, minmax(300px, 1fr))" }) {
  return (
    <ul className="check-list" style={{ display: "grid", gridTemplateColumns: columns, columnGap: 56, marginTop: 0 }}>
      {service.points.map((p) => (
        <li key={p}>
          <Check size={18} aria-hidden="true" />
          {p}
        </li>
      ))}
    </ul>
  );
}

function Questions({ faqs, title = "Common questions." }) {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 1040 }}>
        <Reveal>
          <span className="eyebrow">Questions</span>
          <h2 className="h2" style={{ margin: "20px 0 40px" }}>{title}</h2>
        </Reveal>
        <Reveal>
          <FaqList items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}

function More({ slug }) {
  return (
    <>
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">More services</span>
            <h2 className="h2" style={{ margin: "20px 0 0" }}>Part of a complete revenue cycle.</h2>
          </Reveal>
        </div>
      </section>
      <section className="service-tiles-wrap" style={{ marginTop: 0, paddingTop: 40, paddingBottom: 72 }}>
        <div className="container">
          <ServiceTiles pages exclude={[slug]} />
        </div>
      </section>
    </>
  );
}

function Closing({ service }) {
  return (
    <CTA
      showServicesLink={false}
      title={`Talk to us about ${service.title.toLowerCase()}.`}
      text="Start with a consultation. We’ll review how your revenue cycle runs today and recommend where support will make the biggest difference."
    />
  );
}

function Hero({ service, d, picture }) {
  return (
    <PageHero
      eyebrow="Services"
      title={service.title}
      lead={service.short}
      image={picture}
      crumb={service.title}
      variant={d.hero === "full" ? "full" : undefined}
    />
  );
}

function IntroIcon({ service }) {
  return (
    <span className="service-block__icon" style={{ marginBottom: 20 }}>
      <Icon name={service.icon} size={26} />
    </span>
  );
}

// Layout 1: photo-left introduction, then a vertical timeline of steps.
function Timeline({ service, d, picture }) {
  return (
    <>
      <Hero service={service} d={d} picture={picture} />
      <section className="section">
        <div className="container split">
          <Reveal className="media media--wide media--mono media--wipe">
            <img src={picture} alt={`${service.title} for medical practices`} loading="lazy" />
          </Reveal>
          <Reveal delay={0.1}>
            <IntroIcon service={service} />
            <span className="eyebrow" style={{ display: "block" }}>How we handle it</span>
            <h2 className="h2" style={{ margin: "20px 0 24px" }}>{service.title}</h2>
            <p className="lead">{d.intro}</p>
            <p style={{ marginTop: 20 }}>{service.body}</p>
          </Reveal>
        </div>
      </section>
      <section className="section section--gray">
        <div className="container" style={{ maxWidth: 960 }}>
          <Reveal>
            <span className="eyebrow">Step by step</span>
            <h2 className="h2" style={{ margin: "20px 0 48px" }}>How it works.</h2>
          </Reveal>
          <ol className="svc-timeline">
            {d.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.06}>
                <span className="svc-timeline__num">{num(i)}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">What’s included</span>
            <h2 className="h2" style={{ margin: "20px 0 36px" }}>Everything covered, nothing left in a queue.</h2>
          </Reveal>
          <Reveal><Included service={service} /></Reveal>
        </div>
      </section>
      <Questions faqs={d.faqs} />
      <More slug={service.slug} />
      <Closing service={service} />
    </>
  );
}

// Layout 2: a dark statement band, step cards, then photo-right with included items.
function Cards({ service, d, picture }) {
  return (
    <>
      <Hero service={service} d={d} picture={picture} />
      <section className="section section--navy">
        <div className="container" style={{ maxWidth: 980 }}>
          <Reveal>
            <span className="eyebrow">Why it matters</span>
            <p className="svc-statement">{d.insight}</p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">Our approach</span>
            <h2 className="h2" style={{ margin: "20px 0 40px" }}>{service.title}, in four moves.</h2>
          </Reveal>
          <div className="pillars">
            {d.steps.map((s, i) => (
              <Reveal className="pillar spotlight" key={s.title} delay={i * 0.08}>
                <span className="pillar__label">{num(i)} — Step</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--gray">
        <div className="container split">
          <Reveal delay={0.1}>
            <IntroIcon service={service} />
            <span className="eyebrow" style={{ display: "block" }}>What’s included</span>
            <h2 className="h2" style={{ margin: "20px 0 24px" }}>{service.title}.</h2>
            <p className="lead" style={{ marginBottom: 28 }}>{d.intro}</p>
            <Included service={service} columns="1fr" />
          </Reveal>
          <Reveal className="media media--wide media--mono media--wipe">
            <img src={picture} alt={`${service.title} for medical practices`} loading="lazy" />
          </Reveal>
        </div>
      </section>
      <Questions faqs={d.faqs} title="Questions we hear." />
      <More slug={service.slug} />
      <Closing service={service} />
    </>
  );
}

// Layout 3: sticky heading beside numbered rows, a photo band, then a wide checklist.
function Stacked({ service, d, picture }) {
  return (
    <>
      <Hero service={service} d={d} picture={picture} />
      <section className="section">
        <div className="container svc-sticky">
          <Reveal className="svc-sticky__head">
            <IntroIcon service={service} />
            <span className="eyebrow" style={{ display: "block" }}>The process</span>
            <h2 className="h2" style={{ margin: "20px 0 24px" }}>{service.title}.</h2>
            <p className="lead">{d.intro}</p>
          </Reveal>
          <div className="svc-rows">
            {d.steps.map((s, i) => (
              <Reveal key={s.title} className="svc-row" delay={i * 0.06}>
                <span className="svc-row__num">{num(i)}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="svc-band">
        <img src={picture} alt="" loading="lazy" />
        <div className="svc-band__text container">
          <Reveal>
            <p className="svc-statement">{d.insight}</p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">What’s included</span>
            <h2 className="h2" style={{ margin: "20px 0 36px" }}>Included in {service.title.toLowerCase()}.</h2>
          </Reveal>
          <Reveal><Included service={service} columns="repeat(auto-fit, minmax(260px, 1fr))" /></Reveal>
        </div>
      </section>
      <Questions faqs={d.faqs} title="Before you ask." />
      <More slug={service.slug} />
      <Closing service={service} />
    </>
  );
}

export default function ServiceLayout({ service, d }) {
  const picture = images[d.image] || images.physicianLaptop;
  const Layout = d.layout === 2 ? Cards : d.layout === 3 ? Stacked : Timeline;
  return (
    <div className="accent-scope" style={{ "--accent": d.accent }}>
      <Layout service={service} d={d} picture={picture} />
    </div>
  );
}
