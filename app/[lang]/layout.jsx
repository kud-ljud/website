import { Caveat_Brush, Special_Elite } from "next/font/google";
import Link from "next/link";
import LangSwitch from "../components/LangSwitch.jsx";
import { site } from "../../lib/content.js";
import { LANGS, SHOW_TYPES, dict, paths } from "../../lib/i18n.js";
import "../globals.css";
import s from "./layout.module.css";

// Both fonts include latin-ext, which Slovenian č, š, ž need. Swap the marker font here if you want another look.
const marker = Caveat_Brush({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-marker" });
const typewriter = Special_Elite({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-type" });

export const metadata = {
  title: { default: site.name, template: `%s – ${site.name}` },
};

export const dynamicParams = false; // only /sl and /en
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  const t = dict[lang];
  return (
    <html lang={lang} className={`${marker.variable} ${typewriter.variable}`}>
      <body>
        <header className={s.header}>
          <Link className={s.brand} href={`/${lang}/`}>
            <img className={s.logo} src="/logo.png" alt={site.name} width="56" height="56" />
          </Link>
          <nav>
            {SHOW_TYPES.map((type) => (
              <Link key={type} className={s.navLink} href={`/${lang}/${paths[lang][type]}/`}>{t[type].toLowerCase()}</Link>
            ))}
            <Link className={s.navLink} href={`/${lang}/${paths[lang].calendar}/`}>{t.calendar.toLowerCase()}</Link>
            <Link className={s.navLink} href={`/${lang}/${paths[lang].contacts}/`}>{t.contacts.toLowerCase()}</Link>
            <LangSwitch lang={lang} />
          </nav>
        </header>
        <main className={s.main}>{children}</main>
        <footer className={s.footer}>
          <p>{site.fullName}</p>
          <p>{site.address.replace("\n", ", ")}</p>
          <p>T: {site.phone} · E: <a href={`mailto:${site.email}`}>{site.email}</a></p>
        </footer>
      </body>
    </html>
  );
}
