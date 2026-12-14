import Link from "next/link";
import Pin from "./Pin.jsx";
import { paths } from "../../lib/i18n.js";
import s from "./ShowCards.module.css";

const TILTS = [-1.5, 1.2, -0.5]; // photos take turns at a slight angle

export default function ShowCards({ shows, lang }) {
  const href = (show) => `/${lang}/${paths[lang][show.type]}/${show.slug}/`;
  return (
    <ul className={s.cards}>
      {shows.map((show, i) => (
        <li key={show.slug}>
          {show.cover && (
            <Pin className={s.cover} tilt={TILTS[i % TILTS.length]}>
              {/* The title below is the accessible link, so keyboard and screen reader users skip this duplicate */}
              <Link className={s.coverLink} href={href(show)} tabIndex={-1} aria-hidden="true">
                <img src={show.cover} alt="" loading="lazy" />
              </Link>
            </Pin>
          )}
          <Link className={s.name} href={href(show)}>{show.title}</Link>
          {show.subtitle && <small className={s.subtitle}>{show.subtitle}</small>}
        </li>
      ))}
    </ul>
  );
}
