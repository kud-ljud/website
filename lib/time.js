import { intlLocale } from "./i18n.js";

const TZ = "Europe/Ljubljana";

// Event times are stored as naive local "YYYY-MM-DDTHH:mm" strings, which compare correctly as plain strings.
// Also accepts a full ISO string with Z/offset, in case the CMS ever writes one.
export const toLocal = (s) =>
  /(Z|[+-]\d\d:?\d\d)$/.test(s)
    ? new Date(s).toLocaleString("sv-SE", { timeZone: TZ }).slice(0, 16).replace(" ", "T")
    : String(s).slice(0, 16);

export const localNow = () => toLocal(new Date().toISOString());

// Prints the stored wall-clock time as-is (parsed as UTC, printed as UTC, so nothing shifts).
const fmt = (s, opts, lang) =>
  new Intl.DateTimeFormat(intlLocale[lang], { timeZone: "UTC", ...opts }).format(new Date(s + "Z"));

// "SOB 20. MAREC 2027" / "SAT 20 MARCH 2027": weekday, day, full month name and year on one line.
export const dateTape = (s, lang) =>
  `${fmt(s, { weekday: "short" }, lang).replace(".", "")} ${new Date(s + "Z").getUTCDate()}${lang === "sl" ? "." : ""} ${fmt(s, { month: "long" }, lang)} ${s.slice(0, 4)}`.toUpperCase();

export const timeOnly = (s, lang) => fmt(s, { hour: "2-digit", minute: "2-digit" }, lang);
