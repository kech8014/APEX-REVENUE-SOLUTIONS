import { images } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import LocationTiles from "@/components/LocationTiles";
import CTA from "@/components/CTA";

export const metadata = pageMeta({
  title: "Medical Billing Across the New York Area",
  description:
    "Medical billing and revenue cycle support for practices in New York City, New York State, New Jersey and Connecticut, from a New York-based team.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Locations"
        title="Billing that knows your market."
        lead="Payers, state programs and auto and workers’ compensation rules differ from place to place. We are based in New York and support practices across the tri-state area and beyond."
        image={images.corridor}
        crumb="Locations"
      />
      <section className="service-tiles-wrap">
        <div className="container">
          <LocationTiles />
        </div>
      </section>
      <CTA showServicesLink={false} title="Practice somewhere else?" text="We serve practices across the United States. Tell us where you are and we’ll explain how we would approach your market." />
    </>
  );
}
