"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { calculatorDefaults, outsourcedRange } from "@/lib/calculator";

const money = (n) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(
    Math.max(0, Math.round(n))
  );
const short = (n) =>
  n >= 1e6 ? `$${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}M` : n >= 1e3 ? `$${Math.round(n / 1e3)}k` : money(n);
const pct = (n) => `${(Math.round(n * 10) / 10).toFixed(1)}%`;
const group = (n) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(n);

const fields = [
  { name: "monthlyCollections", label: "Monthly collections", pre: "$", min: 10000, max: 1000000, step: 5000, hint: "Insurance and patient payments received each month." },
  { name: "billingStaff", label: "Billing staff", post: "FTE", min: 0.5, max: 15, step: 0.5, hint: "Full-time equivalents working on billing and follow-up." },
  { name: "salary", label: "Salary per biller", pre: "$", min: 30000, max: 120000, step: 1000, hint: "BLS New York average: $60,510 a year." },
  { name: "benefitsPct", label: "Benefits & payroll taxes", post: "%", min: 0, max: 60, step: 1, hint: "On top of salary. BLS private-industry average: about 43%." },
  { name: "monthlyOverhead", label: "Software & supplies", pre: "$", post: "/mo", min: 0, max: 5000, step: 50, hint: "Billing software, clearinghouse, statements and postage." },
];

// Width of a figure in ch, counting separators as narrow characters.
const textWidth = (t) => `${Math.max(1, t.replace(/[,.]/g, "").length + (t.match(/[,.]/g) || []).length * 0.35) + 0.2}ch`;

// Typed amount that shows thousands separators except while being edited.
function Amount({ field, value, onChange }) {
  const [draft, setDraft] = useState(null);
  return (
    <span className="calc-field__amount">
      {field.pre && <span aria-hidden="true">{field.pre}</span>}
      <input
        id={field.name}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        value={draft ?? group(value)}
        onFocus={(e) => e.target.select()}
        onChange={(e) => {
          const typed = e.target.value.replace(/[^\d.,]/g, "");
          setDraft(typed);
          const n = parseFloat(typed.replace(/,/g, ""));
          onChange(Number.isFinite(n) ? n : 0);
        }}
        onBlur={() => setDraft(null)}
        aria-describedby={`${field.name}-hint`}
        style={{ width: textWidth(draft ?? group(value)) }}
      />
      {field.post && <span aria-hidden="true">{field.post}</span>}
    </span>
  );
}

export default function CostCalculator() {
  const [values, setValues] = useState(calculatorDefaults);
  const [resultsVisible, setResultsVisible] = useState(false);
  const resultsRef = useRef(null);
  const set = (k) => (v) => setValues((s) => ({ ...s, [k]: Math.max(0, v) }));

  useEffect(() => {
    const el = resultsRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setResultsVisible(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const v = values;
  const annual = v.monthlyCollections * 12;
  const inHouse = v.billingStaff * v.salary * (1 + v.benefitsPct / 100) + v.monthlyOverhead * 12;
  const inHousePct = annual ? (inHouse / annual) * 100 : 0;
  const outLow = (annual * outsourcedRange.low) / 100;
  const outHigh = (annual * outsourcedRange.high) / 100;
  const saveLow = Math.max(0, inHouse - outHigh);
  const saveHigh = Math.max(0, inHouse - outLow);
  const scale = Math.max(inHouse, outHigh, 1) * 1.08;
  const w = (n) => `${(n / scale) * 100}%`;

  let headline;
  let sub;
  if (!annual || !inHouse) {
    headline = "—";
    sub = "Enter your figures to see an estimate.";
  } else if (saveHigh <= 0) {
    headline = "Already efficient";
    sub = "Your in-house cost is below typical outsourced rates. A billing review may still find revenue being missed.";
  } else {
    headline = saveLow > 0 ? `${money(saveLow)} – ${money(saveHigh)}` : `Up to ${money(saveHigh)}`;
    sub = saveLow > 0 ? "Potential savings per year at a typical outsourced rate." : "Potential savings per year, depending on the rate you are quoted.";
  }

  return (
    <div className="calc">
      <a href="#calc-results" className={`calc__peek${resultsVisible ? " is-hidden" : ""}`}>
        <span>
          In-house <b>{short(inHouse)}</b>
        </span>
        <span>
          Outsourced <b>{short(outLow)}–{short(outHigh)}</b>
        </span>
        <ArrowDown size={16} aria-label="See full estimate" />
      </a>

      <form className="calc__form" onSubmit={(e) => e.preventDefault()} noValidate>
        <div className="calc__head">
          <span className="calc__badge">1</span>
          <div>
            <h2>Your billing today</h2>
            <p>Drag the sliders or type your own figures.</p>
          </div>
        </div>
        {fields.map((f) => {
          const val = v[f.name];
          const fill = Math.min(100, Math.max(0, ((val - f.min) / (f.max - f.min)) * 100));
          return (
            <div className="calc-field" key={f.name}>
              <div className="calc-field__top">
                <label htmlFor={f.name}>{f.label}</label>
                <Amount field={f} value={val} onChange={set(f.name)} />
              </div>
              <input
                type="range"
                className="calc-range"
                min={f.min}
                max={f.max}
                step={f.step}
                value={Math.min(f.max, Math.max(f.min, val))}
                onChange={(e) => set(f.name)(parseFloat(e.target.value))}
                aria-label={f.label}
                style={{ "--fill": `${fill}%` }}
              />
              <p className="calc-field__hint" id={`${f.name}-hint`}>
                {f.hint}
              </p>
            </div>
          );
        })}
      </form>

      <div className="calc__results" id="calc-results" ref={resultsRef} aria-live="polite">
        <div className="calc__head calc__head--dark">
          <span className="calc__badge">2</span>
          <div>
            <h2>Your estimate</h2>
            <p>Based on {money(annual)} in annual collections.</p>
          </div>
        </div>

        <div className="calc__savings">
          <span className="calc__savings-value">{headline}</span>
          <span className="calc__savings-sub">{sub}</span>
        </div>

        <div className="calc__bars">
          <div className="calc-bar">
            <div className="calc-bar__label">
              <span>In-house billing</span>
              <b>{money(inHouse)}</b>
            </div>
            <div className="calc-bar__track">
              <i className="calc-bar__fill calc-bar__fill--house" style={{ width: w(inHouse) }} />
            </div>
            <span className="calc-bar__meta">{pct(inHousePct)} of collections</span>
          </div>
          <div className="calc-bar">
            <div className="calc-bar__label">
              <span>Outsourced billing</span>
              <b>
                {money(outLow)} – {money(outHigh)}
              </b>
            </div>
            <div className="calc-bar__track">
              <i className="calc-bar__fill calc-bar__fill--out" style={{ left: w(outLow), width: w(outHigh - outLow) }} />
            </div>
            <span className="calc-bar__meta">
              Typical range: {outsourcedRange.low}%–{outsourcedRange.high}% of collections
            </span>
          </div>
        </div>

        <p className="calc__note">
          An estimate, not a quote. Outsourced fees depend on your specialty, claim volume and the services you need.
          Hidden in-house costs such as staff turnover, time off and denials left unworked are not included.
        </p>
        <Link href="/contact" className="btn">
          Get an exact quote <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
