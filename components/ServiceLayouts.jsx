import Link from "next/link";
import { Check } from "lucide-react";
import { specialtyPages } from "@/lib/specialties";
import { locationPages } from "@/lib/locations";
import { images } from "@/lib/data";
import PageHero from "./PageHero";
import Reveal from "./Reveal";
import Icon from "./Icon";
import CTA from "./CTA";
import FaqList from "./FaqList";
import ServiceTiles from "./ServiceTiles";
import PointTabs from "./PointTabs";
import CalculatorSection from "./CalculatorSection";

const num = (i) => String(i + 1).padStart(2, "0");

const copyFor = (kind, service) =>
  kind === "location"
    ? {
        introEyebrow: "Local billing",
        stepsEyebrow: "The local picture",
        stepsTitle: "What shapes billing here.",
        stepLabel: "Local",
        cardsEyebrow: "The local picture",
        cardsTitle: `What shapes medical billing in ${service.title}.`,
        includedEyebrow: "Areas we serve",
        includedTitle: `Practices we support across ${service.title}.`,
        stackedEyebrow: "The local picture",
        stackedIncluded: "Areas we serve.",
        questionsTitle: "Common questions.",
      }
    : kind === "specialty"
    ? {
        introEyebrow: "Specialty-aware billing",
        stepsEyebrow: "What sets it apart",
        stepsTitle: "What makes it different.",
        stepLabel: "Focus",
        cardsEyebrow: "What sets it apart",
        cardsTitle: `What makes ${service.title.toLowerCase()} billing different.`,
        includedEyebrow: "Practice types",
        includedTitle: "Where we can help.",
        stackedEyebrow: "Why specialty matters",
        stackedIncluded: "Where we can help.",
        questionsTitle: "Common questions.",
      }
    : {
        introEyebrow: "How we handle it",
        stepsEyebrow: "Step by step",
        stepsTitle: "How it works.",
        stepLabel: "Step",
        cardsEyebrow: "Our approach",
        cardsTitle: `${service.title}, in four moves.`,
        includedEyebrow: "What’s included",
        includedTitle: "Everything covered, nothing left in a queue.",
        stackedEyebrow: "The process",
        stackedIncluded: `Included in ${service.title.toLowerCase()}.`,
        questionsTitle: "Common questions.",
      };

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

function Questions({ faqs }) {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 1040 }}>
        <Reveal>
          <h2 className="h2" style={{ margin: "0 0 40px" }}>FAQ</h2>
        </Reveal>
        <Reveal>
          <FaqList items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}

function Review({ service, d }) {
  if (!d.denials && !d.audit) return null;
  return (
    <section className="section section--gray">
      <div className="container split" style={{ alignItems: "start" }}>
        {d.denials && (
          <Reveal>
            <span className="eyebrow">Common denials</span>
            <h2 className="h2" style={{ margin: "20px 0 28px" }}>Why {service.title.toLowerCase()} claims are denied.</h2>
            <ul className="check-list" style={{ marginTop: 0 }}>
              {d.denials.map((p) => (
                <li key={p}><Check size={18} aria-hidden="true" />{p}</li>
              ))}
            </ul>
          </Reveal>
        )}
        {d.audit && (
          <Reveal delay={0.1}>
            <span className="eyebrow">Free claims audit</span>
            <h2 className="h2" style={{ margin: "20px 0 28px" }}>What we review first.</h2>
            <ul className="check-list" style={{ marginTop: 0 }}>
              {d.audit.map((p) => (
                <li key={p}><Check size={18} aria-hidden="true" />{p}</li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function More({ slug, kind }) {
  const spec = kind === "specialty";
  const loc = kind === "location";
  const extra = spec || loc;
  return (
    <>
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">{extra ? "What we handle" : "More services"}</span>
            <h2 className="h2" style={{ margin: "20px 0 0" }}>
              {spec ? "The full revenue cycle, for your specialty." : loc ? "The full revenue cycle, wherever you practice." : "Part of a complete revenue cycle."}
            </h2>
          </Reveal>
        </div>
      </section>
      <section className="service-tiles-wrap" style={{ marginTop: 0, paddingTop: 40, paddingBottom: extra ? 40 : 72 }}>
        <div className="container">
          <ServiceTiles pages exclude={extra ? [] : [slug]} />
        </div>
      </section>
      {extra && (
        <section className="section section--gray">
          <div className="container">
            <Reveal>
              <span className="eyebrow">{loc ? "Other locations" : "Other specialties"}</span>
              <h2 className="h2" style={{ margin: "20px 0 40px" }}>
                {loc ? "More places we support." : "More specialties we support."}
              </h2>
            </Reveal>
            <Reveal>
              <ul className="tags tags--links">
                {(loc ? locationPages : specialtyPages).filter((o) => o.slug !== slug).map((o, i) => (
                  <li key={o.slug}>
                    <Link href={`/${loc ? "locations" : "specialties"}/${o.slug}`}>
                      {o.name}
                      <span>{String(i + 1).padStart(2, "0")}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}

function Closing({ service, kind }) {
  return (
    <>
      {kind === "specialty" && <CalculatorSection specialty={service.title} />}
      <CTA
        showServicesLink={false}
        title={kind === "location" ? `Talk to us about billing in ${service.title}.` : kind === "specialty" ? `Talk to us about ${service.title.toLowerCase()} billing.` : `Talk to us about ${service.title.toLowerCase()}.`}
        text="Start with a consultation. We’ll review how your revenue cycle runs today and recommend where support will make the biggest difference."
      />
    </>
  );
}

function Hero({ service, d, picture, kind }) {
  return (
    <PageHero
      eyebrow={kind === "location" ? "Locations" : kind === "specialty" ? "Specialties" : "Services"}
      title={service.heading || service.title}
      lead={service.short}
      image={picture}
      crumb={service.title}
      variant={d.hero && d.hero !== "split" ? d.hero : undefined}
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
function Timeline({ service, d, picture, kind }) {
  const c = copyFor(kind, service);
  return (
    <>
      <Hero service={service} d={d} picture={picture} kind={kind} />
      <section className="section">
        <div className="container split">
          <Reveal className="media media--wide media--mono media--wipe">
            <img src={picture} alt={`${service.title} for medical practices`} loading="lazy" />
          </Reveal>
          <Reveal delay={0.1}>
            <IntroIcon service={service} />
            <span className="eyebrow" style={{ display: "block" }}>{c.introEyebrow}</span>
            <h2 className="h2" style={{ margin: "20px 0 24px" }}>{service.title}</h2>
            <p className="lead">{d.intro}</p>
            <p style={{ marginTop: 20 }}>{service.body}</p>
          </Reveal>
        </div>
      </section>
      <section className="section section--gray">
        <div className="container" style={{ maxWidth: 960 }}>
          <Reveal>
            <span className="eyebrow">{c.stepsEyebrow}</span>
            <h2 className="h2" style={{ margin: "20px 0 48px" }}>{c.stepsTitle}</h2>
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
            <span className="eyebrow">{c.includedEyebrow}</span>
            <h2 className="h2" style={{ margin: "20px 0 36px" }}>{c.includedTitle}</h2>
          </Reveal>
          <Reveal><Included service={service} /></Reveal>
        </div>
      </section>
      <Review service={service} d={d} />
      <Questions faqs={d.faqs} />
      <More slug={service.slug} kind={kind} />
      <Closing service={service} kind={kind} />
    </>
  );
}

// Layout 4: photo-right introduction, then a grid of numbered cards. No dark band.
function Grid({ service, d, picture, kind }) {
  const c = copyFor(kind, service);
  return (
    <>
      <Hero service={service} d={d} picture={picture} kind={kind} />
      <section className="section">
        <div className="container split">
          <Reveal delay={0.1}>
            <IntroIcon service={service} />
            <span className="eyebrow" style={{ display: "block" }}>{c.introEyebrow}</span>
            <h2 className="h2" style={{ margin: "20px 0 24px" }}>{service.title}</h2>
            <p className="lead">{d.intro}</p>
            <p style={{ marginTop: 20 }}>{service.body}</p>
          </Reveal>
          <Reveal className="media media--wide media--mono media--wipe">
            <img src={picture} alt={`${service.title} for medical practices`} loading="lazy" />
          </Reveal>
        </div>
      </section>
      <section className="section section--gray">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{c.cardsEyebrow}</span>
            <h2 className="h2" style={{ margin: "20px 0 40px" }}>{c.cardsTitle}</h2>
          </Reveal>
          <div className="svc-grid">
            {d.steps.map((s, i) => (
              <Reveal className="svc-card" key={s.title} delay={i * 0.06}>
                <span className="svc-card__num">{num(i)}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{c.includedEyebrow}</span>
            <h2 className="h2" style={{ margin: "20px 0 36px" }}>{c.includedTitle}</h2>
          </Reveal>
          <Reveal><Included service={service} /></Reveal>
        </div>
      </section>
      <Review service={service} d={d} />
      <Questions faqs={d.faqs} />
      <More slug={service.slug} kind={kind} />
      <Closing service={service} kind={kind} />
    </>
  );
}

// Layout 3: sticky heading beside numbered rows, a photo band, then a wide checklist.
function Stacked({ service, d, picture, kind }) {
  const c = copyFor(kind, service);
  return (
    <>
      <Hero service={service} d={d} picture={picture} kind={kind} />
      <section className="section">
        <div className="container svc-sticky">
          <Reveal className="svc-sticky__head">
            <IntroIcon service={service} />
            <span className="eyebrow" style={{ display: "block" }}>{c.stackedEyebrow}</span>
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
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 980 }}>
          <Reveal>
            <p className="svc-callout">{d.insight}</p>
          </Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{c.includedEyebrow}</span>
            <h2 className="h2" style={{ margin: "20px 0 36px" }}>{c.stackedIncluded}</h2>
          </Reveal>
          <Reveal><Included service={service} columns="repeat(auto-fit, minmax(260px, 1fr))" /></Reveal>
        </div>
      </section>
      <Review service={service} d={d} />
      <Questions faqs={d.faqs} />
      <More slug={service.slug} kind={kind} />
      <Closing service={service} kind={kind} />
    </>
  );
}

// Layout 5: intro, then tabs for the key points.
function Tabs({ service, d, picture, kind }) {
  const c = copyFor(kind, service);
  return (
    <>
      <Hero service={service} d={d} picture={picture} kind={kind} />
      <section className="section">
        <div className="container split">
          <Reveal className="media media--wide media--mono media--wipe">
            <img src={picture} alt={`${service.title} for medical practices`} loading="lazy" />
          </Reveal>
          <Reveal delay={0.1}>
            <IntroIcon service={service} />
            <span className="eyebrow" style={{ display: "block" }}>{c.introEyebrow}</span>
            <h2 className="h2" style={{ margin: "20px 0 24px" }}>{service.title}</h2>
            <p className="lead">{d.intro}</p>
          </Reveal>
        </div>
      </section>
      <section className="section section--gray">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{c.stepsEyebrow}</span>
            <h2 className="h2" style={{ margin: "20px 0 40px" }}>{c.stepsTitle}</h2>
          </Reveal>
          <Reveal><PointTabs items={d.steps} /></Reveal>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{c.includedEyebrow}</span>
            <h2 className="h2" style={{ margin: "20px 0 36px" }}>{c.includedTitle}</h2>
          </Reveal>
          <Reveal><Included service={service} columns="repeat(auto-fit, minmax(260px, 1fr))" /></Reveal>
        </div>
      </section>
      <Review service={service} d={d} />
      <Questions faqs={d.faqs} />
      <More slug={service.slug} kind={kind} />
      <Closing service={service} kind={kind} />
    </>
  );
}

// Layout 6: sticky photo beside an expanding list of the key points.
function Accordion({ service, d, picture, kind }) {
  const c = copyFor(kind, service);
  return (
    <>
      <Hero service={service} d={d} picture={picture} kind={kind} />
      <section className="section">
        <div className="container svc-split">
          <Reveal className="svc-split__media">
            <div className="media media--tall media--mono">
              <img src={picture} alt={`${service.title} for medical practices`} loading="lazy" />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <IntroIcon service={service} />
              <span className="eyebrow" style={{ display: "block" }}>{c.introEyebrow}</span>
              <h2 className="h2" style={{ margin: "20px 0 24px" }}>{service.title}</h2>
              <p className="lead" style={{ marginBottom: 36 }}>{d.intro}</p>
            </Reveal>
            <Reveal>
              <FaqList items={d.steps.map((st) => ({ q: st.title, a: st.text }))} />
            </Reveal>
          </div>
        </div>
      </section>
      <section className="section section--gray">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{c.includedEyebrow}</span>
            <h2 className="h2" style={{ margin: "20px 0 36px" }}>{c.includedTitle}</h2>
          </Reveal>
          <Reveal><Included service={service} /></Reveal>
        </div>
      </section>
      <Review service={service} d={d} />
      <Questions faqs={d.faqs} />
      <More slug={service.slug} kind={kind} />
      <Closing service={service} kind={kind} />
    </>
  );
}

// Layout 7: a centered introduction, then big numerals.
function BigNumbers({ service, d, picture, kind }) {
  const c = copyFor(kind, service);
  return (
    <>
      <Hero service={service} d={d} picture={picture} kind={kind} />
      <section className="section">
        <div className="container" style={{ maxWidth: 900, textAlign: "center" }}>
          <Reveal>
            <IntroIcon service={service} />
            <span className="eyebrow" style={{ display: "block" }}>{c.introEyebrow}</span>
            <p className="svc-bigintro">{d.intro}</p>
          </Reveal>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="svc-big">
            {d.steps.map((st, i) => (
              <Reveal key={st.title} className="svc-big__item" delay={i * 0.06}>
                <span className="svc-big__num">{num(i)}</span>
                <div>
                  <h3>{st.title}</h3>
                  <p>{st.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--gray">
        <div className="container">
          <Reveal>
            <span className="eyebrow">{c.includedEyebrow}</span>
            <h2 className="h2" style={{ margin: "20px 0 36px" }}>{c.includedTitle}</h2>
          </Reveal>
          <Reveal><Included service={service} columns="repeat(auto-fit, minmax(280px, 1fr))" /></Reveal>
        </div>
      </section>
      <Review service={service} d={d} />
      <Questions faqs={d.faqs} />
      <More slug={service.slug} kind={kind} />
      <Closing service={service} kind={kind} />
    </>
  );
}

// Layout 8: a tall sticky photo on the left, content scrolling on the right.
function SplitScreen({ service, d, picture, kind }) {
  const c = copyFor(kind, service);
  return (
    <>
      <Hero service={service} d={d} picture={picture} kind={kind} />
      <section className="section">
        <div className="container svc-split svc-split--rev">
          <div>
            <Reveal>
              <IntroIcon service={service} />
              <span className="eyebrow" style={{ display: "block" }}>{c.introEyebrow}</span>
              <h2 className="h2" style={{ margin: "20px 0 24px" }}>{service.title}</h2>
              <p className="lead">{d.intro}</p>
            </Reveal>
            <div className="svc-rows" style={{ marginTop: 40 }}>
              {d.steps.map((st, i) => (
                <Reveal key={st.title} className="svc-row" delay={i * 0.05}>
                  <span className="svc-row__num">{num(i)}</span>
                  <div>
                    <h3>{st.title}</h3>
                    <p>{st.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <span className="eyebrow" style={{ display: "block", margin: "48px 0 20px" }}>{c.includedEyebrow}</span>
              <Included service={service} columns="1fr" />
            </Reveal>
          </div>
          <Reveal className="svc-split__media">
            <div className="media media--tall media--mono">
              <img src={picture} alt={`${service.title} for medical practices`} loading="lazy" />
            </div>
          </Reveal>
        </div>
      </section>
      <Review service={service} d={d} />
      <Questions faqs={d.faqs} />
      <More slug={service.slug} kind={kind} />
      <Closing service={service} kind={kind} />
    </>
  );
}


const LAYOUTS = { 1: Timeline, 3: Stacked, 4: Grid, 5: Tabs, 6: Accordion, 7: BigNumbers, 8: SplitScreen };

export default function ServiceLayout({ service, d, kind = "service" }) {
  const picture = images[d.image] || images.physicianLaptop;
  const Layout = LAYOUTS[d.layout] || Timeline;
  const classes = ["accent-scope", `photo--${d.photo || "gray"}`, `icon--${d.icon || "square"}`, `pat--${d.pattern || "none"}`].join(" ");
  return (
    <div className={classes} style={{ "--accent": d.accent }}>
      <Layout service={service} d={d} picture={picture} kind={kind} />
    </div>
  );
}
