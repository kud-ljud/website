import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import yaml from "js-yaml";
import { marked } from "marked";
import { CATEGORIES, SHOW_TYPES } from "./i18n.js";
import { toLocal } from "./time.js";

const root = path.join(process.cwd(), "content");
const json = (f) => JSON.parse(fs.readFileSync(path.join(root, f), "utf8"));

// JSON_SCHEMA keeps dates as strings (default YAML parsing turns them into Date objects and loses the time zone).
const parse = (src) => matter(src, { engines: { yaml: (s) => yaml.load(s, { schema: yaml.JSON_SCHEMA }) } });

const empty = (v) => v == null || (typeof v === "string" && !v.trim()) || (Array.isArray(v) && !v.length);

// Entries are stored as <slug>.sl.md (required) and <slug>.en.md (optional).
// Anything missing or empty in the English file falls back to the Slovenian text.
function readDir(dir, lang) {
  const files = {};
  for (const f of fs.readdirSync(path.join(root, dir))) {
    const m = f.match(/^(.+)\.(sl|en)\.md$/);
    if (!m) continue;
    const { data, content } = parse(fs.readFileSync(path.join(root, dir, f), "utf8"));
    (files[m[1]] ??= {})[m[2]] = { ...data, body: content };
  }
  return Object.entries(files).map(([slug, v]) => {
    if (!v.sl) throw new Error(`content/${dir}/${slug}.sl.md manjka (slovenska različica je obvezna)`);
    const merged = { ...v.sl, slug, file: `content/${dir}/${slug}.sl.md` };
    for (const [k, val] of Object.entries(v[lang] ?? {})) if (!empty(val)) merged[k] = val;
    return merged;
  });
}

export const site = json("site.json");
export const funders = json("partners.json").funders;

export const getShows = (lang) =>
  readDir("shows", lang)
    .map((s) => {
      if (!SHOW_TYPES.includes(s.type)) throw new Error(`${s.file}: neznana vrsta "${s.type}" (dovoljeno: ${SHOW_TYPES.join(", ")})`);
      for (const [type, allowed] of Object.entries(CATEGORIES)) {
        const bad = (s[`categories_${type}`] ?? []).find((c) => !allowed.includes(c));
        if (bad) throw new Error(`${s.file}: neznana podkategorija "${bad}" (dovoljeno: ${allowed.join(", ")})`);
      }
      return s;
    })
    .sort((a, b) => a.title.localeCompare(b.title, lang));
export const getShow = (lang, slug) => getShows(lang).find((s) => s.slug === slug);
export const renderMarkdown = (md) => marked.parse(md ?? ""); // editors are trusted, so raw HTML passes through

// Calendar entries joined with their show, sorted oldest first. Plain data, so it can go to client components.
export const getEvents = (lang) => {
  const shows = Object.fromEntries(getShows(lang).map((s) => [s.slug, s]));
  return readDir("events", lang)
    .map((e) => {
      const show = shows[e.show];
      if (!show) throw new Error(`${e.file}: projekt "${e.show}" ne obstaja (je bil izbrisan?)`);
      return { start: toLocal(e.start), location: e.location ?? "", note: e.note ?? "", slug: show.slug, type: show.type, title: show.title };
    })
    .sort((a, b) => a.start.localeCompare(b.start));
};
