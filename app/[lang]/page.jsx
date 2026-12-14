import Link from "next/link";
import Events from "../components/Events.jsx";
import ShowCards from "../components/ShowCards.jsx";
import { getEvents, getShows } from "../../lib/content.js";
import { SHOW_TYPES, dict, paths } from "../../lib/i18n.js";
import { localNow } from "../../lib/time.js";

export default async function Home({ params }) {
  const { lang } = await params;
  const t = dict[lang];
  const shows = getShows(lang);
  return (
    <>
      <h1>{t.homeTitle}</h1>
      <p className="subtitle">{t.homeSub}</p>

      <Events lang={lang} heading={t.upcoming} events={getEvents(lang)} mode="upcoming" buildNow={localNow()} limit={5} />
      <p><Link href={`/${lang}/${paths[lang].calendar}/`}>{t.fullCalendar}</Link></p>

      {SHOW_TYPES.map((type) => {
        const list = shows.filter((show) => show.type === type);
        return list.length > 0 && (
          <section key={type}>
            <h2>{t[type]}</h2>
            <ShowCards lang={lang} shows={list} />
          </section>
        );
      })}
    </>
  );
}
