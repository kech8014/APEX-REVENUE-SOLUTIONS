import { images } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import SpecialtyTiles from "@/components/SpecialtyTiles";
import CTA from "@/components/CTA";
import CalculatorSection from "@/components/CalculatorSection";

export const metadata = pageMeta({
  title: "Medical Billing by Specialty",
  description:
    "Medical billing and revenue cycle support across 15 specialties, from cardiology and orthopedics to anesthesiology, radiology and primary care.",
  path: "/specialties",
});

export default function SpecialtiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Specialties"
        title="Billing built around your specialty."
        lead="Each specialty has its own coding patterns, payer rules and documentation requirements. Choose yours to see the practice types we are prepared to support."
        image={images.physicianTablet}
        crumb="Specialties"
      />
      <section className="service-tiles-wrap">
        <div className="container">
          <SpecialtyTiles />
        </div>
      </section>
      <CalculatorSection />
      <CTA showServicesLink={false} title="Don’t see your specialty?" text="Ask us about it. We’ll tell you plainly whether we can support your practice and how we would approach it." />
    </>
  );
}
