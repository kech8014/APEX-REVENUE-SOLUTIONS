import { ArrowUpRight } from "lucide-react";
import { locationPages } from "@/lib/locations";
import Icon from "./Icon";
import Reveal from "./Reveal";

// Grid of location tiles, each opening its own page.
export default function LocationTiles() {
  return (
    <nav className="service-tiles" aria-label="Locations">
      {locationPages.map((l, i) => (
        <Reveal as="a" key={l.slug} href={`/locations/${l.slug}`} className="service-tile" delay={i * 0.06}>
          <span className="service-tile__top">
            <span className="service-tile__icon">
              <Icon name={l.icon} size={22} />
            </span>
            <span className="index">{String(i + 1).padStart(2, "0")}</span>
          </span>
          <strong>{l.name}</strong>
          <span className="service-tile__text">Including {l.areas.slice(0, 3).join(", ")}.</span>
          <span className="service-tile__go" aria-hidden="true">
            <ArrowUpRight size={16} />
          </span>
        </Reveal>
      ))}
    </nav>
  );
}
