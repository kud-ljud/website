"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { paths } from "../../lib/i18n.js";
import { dateTape, localNow, timeOnly } from "../../lib/time.js";
import s from "./Events.module.css";

// The page is built at deploy time, so `buildNow` decides the first render; after load the
// visitor's real time takes over and events that have started move from upcoming to past.
// `compact` is the narrow side-panel layout, `collapsible` wraps the list in a closed-by-default box.
export default function Events({ events, mode, buildNow, limit, heading, showTitle = true, lang, compact, collapsible }) {
  const [now, setNow] = useState(buildNow);
  useEffect(() => setNow(localNow()), []);

  const list =
    mode === "past"
      ? events.filter((e) => e.start < now).reverse()
      : events.filter((e) => e.start >= now);

  if (!list.length) return null;

  const items = (
    <ul className={compact ? `${s.list} ${s.compact}` : s.list}>
      {list.slice(0, limit).map((e, i) => (
        <li key={e.slug + e.start} className={mode === "past" ? `${s.item} ${s.past}` : s.item}>
          {showTitle && <Link className={s.title} href={`/${lang}/${paths[lang].projects}/${e.slug}/`}>{e.title}</Link>}
          <time className={s.tape} dateTime={e.start} style={{ "--r": i % 2 ? "0.8deg" : "-1deg" }}>
            {dateTape(e.start, lang)}
          </time>
          <span className={s.where}>{timeOnly(e.start, lang)}{e.location && ` · ${e.location}`}</span>
          {e.note && <em className={s.note}>{e.note}</em>}
        </li>
      ))}
    </ul>
  );

  // Collapsed by default: a native <details>, so it also works without JavaScript.
  if (collapsible) {
    return (
      <details className={`box ${s.details}`}>
        <summary className={`marker ${s.summary}`}>{heading} ({list.length})</summary>
        {items}
      </details>
    );
  }
  return (
    <>
      {heading && <h2 className={compact ? s.heading : undefined}>{heading}</h2>}
      {items}
    </>
  );
}
