import { ArrowUpRight } from "lucide-react";
import { locationPages } from "@/lib/locations";
import { locationDetails } from "@/lib/locationDetails";
import Icon from "./Icon";
import Reveal from "./Reveal";

// Grid of location tiles, each opening its own page.
export default function LocationTiles() {
  return (
    <nav className="service-tiles service-tiles--locations" aria-label="Locations">
      {locationPages.map((l, i) => (
        <Reveal as="a" key={l.slug} href={`/locations/${l.slug}`} className="service-tile" delay={i * 0.06}>
          <span className="service-tile__top">
            <span className="service-tile__icon">
              <Icon name={l.icon} size={22} />
            </span>
            <span className="index">{String(i + 1).padStart(2, "0")}</span>
          </span>
          <strong>{l.name}</strong>
          <span className="service-tile__text">{locationDetails[l.slug].lead}</span>
          <span className="service-tile__go" aria-hidden="true">
            <ArrowUpRight size={16} />
          </span>
        </Reveal>
      ))}
      <Reveal
        as="a"
        href="/contact"
        className="service-tile service-tile--else"
        delay={locationPages.length * 0.06}
      >
        <span className="service-tile__top">
          <span className="service-tile__icon">
            <Icon name="Globe" size={22} />
          </span>
          <span className="index">US</span>
        </span>
        <strong>Practice somewhere else?</strong>
        <span className="service-tile__text">
          We serve practices across the United States. Tell us where you are.
        </span>
        <span className="service-tile__go" aria-hidden="true">
          <ArrowUpRight size={16} />
        </span>
      </Reveal>
    </nav>
  );
}
