"use client";

import { useState } from "react";
import { ArrowUpRight, MoreHorizontal } from "lucide-react";
import { specialtyPages } from "@/lib/specialties";
import { specialtyDetails } from "@/lib/specialtyDetails";
import Icon from "./Icon";
import Reveal from "./Reveal";

// Grid of specialty tiles, each opening its own page.
//
// On wide screens the grid is 7 across. There the tiles after `limit` stay
// hidden and a "…" tile takes the next slot, so two full rows show and no tile
// sits alone on a third row; clicking it opens the rest. On narrower screens
// (4 and 2 across) every tile shows and the "…" tile is hidden by CSS.
export default function SpecialtyTiles({ exclude = [], limit = 13 }) {
  const items = specialtyPages.filter((s) => !exclude.includes(s.slug));
  const [open, setOpen] = useState(false);
  const extra = items.slice(limit);
  const canCollapse = extra.length > 1;

  const tile = (s, i) => (
    <Reveal
      as="a"
      key={s.slug}
      href={`/specialties/${s.slug}`}
      className={`service-tile${i >= limit ? " service-tile--extra" : ""}`}
      delay={(i % 4) * 0.06}
    >
      <span className="service-tile__top">
        <span className="service-tile__icon">
          <Icon name={s.icon} size={22} />
        </span>
        <span className="index">{String(i + 1).padStart(2, "0")}</span>
      </span>
      <strong>{s.name}</strong>
      <span className="service-tile__text">{specialtyDetails[s.slug].lead}</span>
      <span className="service-tile__go" aria-hidden="true">
        <ArrowUpRight size={16} />
      </span>
    </Reveal>
  );

  return (
    <nav
      className={`service-tiles service-tiles--specialties${canCollapse && !open ? " is-collapsed" : ""}`}
      aria-label="Specialties"
    >
      {items.slice(0, limit).map(tile)}
      {canCollapse && !open && (
        <button
          type="button"
          className="service-tile service-tile--more"
          onClick={() => setOpen(true)}
          aria-label={`Show ${extra.length} more specialties: ${extra.map((s) => s.name).join(", ")}`}
        >
          <span className="service-tile__more-dots" aria-hidden="true">
            <MoreHorizontal size={30} />
          </span>
          <strong>+{extra.length} more</strong>
          <span className="service-tile__text">{extra.map((s) => s.name).join(" · ")}</span>
        </button>
      )}
      {extra.map((s, j) => tile(s, limit + j))}
    </nav>
  );
}
