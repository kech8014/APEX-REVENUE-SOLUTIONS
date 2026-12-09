import { ArrowUpRight } from "lucide-react";
import { specialtyPages } from "@/lib/specialties";
import Icon from "./Icon";
import Reveal from "./Reveal";

// Grid of specialty tiles, each opening its own page.
export default function SpecialtyTiles({ exclude = [] }) {
  const items = specialtyPages.filter((s) => !exclude.includes(s.slug));
  return (
    <nav className="service-tiles" aria-label="Specialties">
      {items.map((s, i) => (
        <Reveal as="a" key={s.slug} href={`/specialties/${s.slug}`} className="service-tile" delay={(i % 4) * 0.06}>
          <span className="service-tile__top">
            <span className="service-tile__icon">
              <Icon name={s.icon} size={22} />
            </span>
            <span className="index">{String(i + 1).padStart(2, "0")}</span>
          </span>
          <strong>{s.name}</strong>
          <span className="service-tile__text">
            {s.types.length} practice types, including {s.types[0]}.
          </span>
          <span className="service-tile__go" aria-hidden="true">
            <ArrowUpRight size={16} />
          </span>
        </Reveal>
      ))}
    </nav>
  );
}
