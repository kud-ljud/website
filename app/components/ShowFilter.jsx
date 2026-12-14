"use client";

import { useState } from "react";
import ShowCards from "./ShowCards.jsx";
import s from "./ShowFilter.module.css";

// Category buttons above the show cards, one active at a time. `filters` is [[key, label], ...].
// Without JavaScript the buttons do nothing and every show stays listed.
export default function ShowFilter({ shows, lang, filters, allLabel }) {
  const [active, setActive] = useState(null);
  const shown = active ? shows.filter((show) => show.categories.includes(active)) : shows;
  return (
    <>
      {filters.length > 0 && (
        <div className={s.filters}>
          {[[null, allLabel], ...filters].map(([key, label]) => (
            <button key={key ?? ""} type="button" className={s.filter} aria-pressed={active === key} onClick={() => setActive(key)}>
              {label}
            </button>
          ))}
        </div>
      )}
      <ShowCards lang={lang} shows={shown} />
    </>
  );
}
