import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import CostCalculator from "./CostCalculator";

// The cost calculator as a page section, shown at the bottom of the
// specialty pages. The full page lives at /cost-calculator.
export default function CalculatorSection({ specialty }) {
  return (
    <section className="section" id="cost-calculator">
      <div className="container">
        <SectionHead eyebrow="Cost calculator" title="What does your billing cost today?">
          {specialty
            ? `Estimate what in-house billing costs your ${specialty.toLowerCase()} practice and compare it with typical outsourced billing fees.`
            : "Estimate the full cost of billing in-house and compare it with typical outsourced billing fees."}
        </SectionHead>
        <Reveal>
          <CostCalculator />
        </Reveal>
      </div>
    </section>
  );
}
