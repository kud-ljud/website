# KUD Ljud website

[Next.js](https://nextjs.org/) (static export) + [Sveltia CMS](https://github.com/sveltia/sveltia-cms) for editing, hosted on Netlify. Content lives in this repo as files; publishing in the CMS makes a commit, and Netlify rebuilds the site (about a minute).

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Where things are

| What | Where | Edited in CMS as |
|---|---|---|
| Performances / projects / workshops (field *Kategorija* picks the menu tab) | `content/shows/<name>.sl.md` and `.en.md` | Predstave, projekti, delavnice |
| Calendar (one file per performance date) | `content/events/<name>.sl.md` and `.en.md` | Koledar |
| Funders + logos | `content/partners.json` | Financerji in kontakt |
| Contact details | `content/site.json` | Financerji in kontakt |
| Uploaded photos / logos / PDFs | `public/uploads/` | (automatic) |
| CMS fields | `public/admin/config.yml` | – |
| Pages | `app/[lang]/` | – |
| Interface texts (menu, headings) in both languages | `lib/i18n.js` | – |
| Reading the content files | `lib/content.js` | – |

A calendar entry points at a show, so a show with 5 repeats is 1 show + 5 calendar entries. Funders are entered once and picked from a list on each show.

Everything under `content/` carries sample data (`primer-predstave*`, "Primer financerja"). Delete it once real content exists.

## Setup checklist

1. **Create the GitHub repo** `website` in the `kud-ljud` organisation and push this folder to it.
2. **Check `public/admin/config.yml`**: `repo:` must be `kud-ljud/website` (change it if the repo moves or is renamed).
3. **Netlify**: *Add new site → Import from Git*, pick the repo. The settings come from `netlify.toml`.
4. **Logging in** (see below), then open `https://<your-site>/admin/`.
5. **At launch**: delete the `noindex` header block at the end of `netlify.toml`, or search engines will never list the site.

### Logging in

Sveltia talks to GitHub directly from the browser, so each editor needs a GitHub account with write access to this repo.

- **Quick start:** on the login screen choose *Sign in Using Access Token* and paste a GitHub personal access token (fine-grained, this repo only, *Contents: read & write*). Fine for the first tester, awkward for non-technical members.
- **Proper:** deploy [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) (a tiny Cloudflare Worker, free) with a GitHub OAuth app, then uncomment `base_url` in `config.yml`. Editors then get a normal "Sign in with GitHub" button.

## Notes

- **Look:** a black and white zine style. Marker headings use Caveat Brush and small print uses Special Elite, both from Google Fonts and bundled at build time by `next/font` (both cover Slovenian č, š, ž). Fonts are set in `app/layout.jsx` and everything else in `app/globals.css`. Photos are shown in colour.
- **Styles:** CSS Modules. Each component has its own stylesheet next to it (`Events.module.css`, `Carousel.module.css`, `Pin.module.css`, the show page's `show.module.css`, and so on), so a class only exists where it is used. `app/globals.css` holds only the shared basics: colours, fonts, headings and the white `.box` panel. One property per line, so diffs stay readable.
- **Languages:** the site lives at `/sl/` and `/en/` (the root `/` picks one from the browser language, see `public/index.html`). Slovenian is required, English is optional: any English field left empty falls back to the Slovenian text, and a show with no `.en.md` file is shown in Slovenian on the English site. In the CMS, fields marked as translatable have a Slovenian/English switch. Page addresses are translated (`/sl/koledar/` ↔ `/en/calendar/`): the names live in `paths` in `lib/i18n.js`, the page code lives in the English folders in `app/[lang]/` (`calendar`, `contacts`), and each Slovenian folder (`koledar`, `kontakti`) just re-exports it. To rename an address, change both. The three show tabs (predstave/projekti/delavnice and their English names) all come from the one `app/[lang]/[section]/` folder, so renaming those only needs `paths`. A show lives under its type's address and keeps the CMS slug in both languages (`/en/performances/kako-je-nastal-svet/`).
- **Photos:** the main photo and the extra photos form one carousel above the description. Resize photos to about 1600 px wide before uploading, since originals can be several MB.
- **Static export:** `next.config.mjs` sets `output: "export"`, so the site is plain HTML/JS files with no server. Features that need a server (API routes, on-demand rendering, image optimisation) are off.
- **Times** are stored as local Ljubljana wall-clock time (`2027-03-20T20:00`).
- **Past vs upcoming** is decided at build time, and `app/components/Events.jsx` re-checks in the visitor's browser so events that have since started move to "past". Without JavaScript, lists stay as of the last build.
- **Descriptions** are Markdown rendered with `marked`; raw HTML in them is not stripped, so only trusted people should have CMS access.
- **Deleting a show** that still has calendar entries makes the build fail with a message naming the entry. Netlify keeps serving the previous version; delete the leftover entries and it builds again.
- **Sveltia version** is pinned in `public/admin/index.html`. Bump it deliberately.
