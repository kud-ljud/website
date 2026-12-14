"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LANGS, paths } from "../../lib/i18n.js";
import s from "./LangSwitch.module.css";

// Links to the same page in the other language (/sl/koledar/ <-> /en/calendar/, /sl/projekti/x/ <-> /en/projects/x/).
export default function LangSwitch({ lang }) {
  const [, , folder = "", ...rest] = usePathname().split("/"); // "/sl/projekti/x/" -> ["", "sl", "projekti", "x", ""]
  const page = Object.keys(paths[lang]).find((k) => paths[lang][k] === folder);
  const hrefIn = (l) => ["", l, page ? paths[l][page] : folder, ...rest].join("/");
  return (
    <span className={s.lang}>
      {LANGS.map((l) =>
        l === lang ? <b className={s.current} key={l}>{l.toUpperCase()}</b> : <Link key={l} href={hrefIn(l)} hrefLang={l}>{l.toUpperCase()}</Link>
      )}
    </span>
  );
}
