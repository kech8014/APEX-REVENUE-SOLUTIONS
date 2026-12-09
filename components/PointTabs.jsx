"use client";

import { useState } from "react";

// Tabbed view of the key points: a vertical tab list beside the active panel.
export default function PointTabs({ items }) {
  const [active, setActive] = useState(0);
  const onKey = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      setActive((a) => (a + 1) % items.length);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActive((a) => (a - 1 + items.length) % items.length);
    }
  };
  return (
    <div className="svc-tabs">
      <div className="svc-tabs__list" role="tablist" aria-orientation="vertical" onKeyDown={onKey}>
        {items.map((it, i) => (
          <button
            key={it.title}
            type="button"
            role="tab"
            id={`tab-${i}`}
            aria-selected={active === i}
            aria-controls={`panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            className={active === i ? "is-active" : ""}
            onClick={() => setActive(i)}
          >
            <span>{String(i + 1).padStart(2, "0")}</span>
            {it.title}
          </button>
        ))}
      </div>
      {/* Panels share one cell, so the box keeps the size of the longest one */}
      <div className="svc-tabs__panels">
        {items.map((it, i) => (
          <div
            key={it.title}
            role="tabpanel"
            id={`panel-${i}`}
            aria-labelledby={`tab-${i}`}
            aria-hidden={active !== i}
            inert={active !== i}
            className={`svc-tabs__panel${active === i ? " is-active" : ""}`}
          >
            <span className="svc-tabs__big">{String(i + 1).padStart(2, "0")}</span>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
