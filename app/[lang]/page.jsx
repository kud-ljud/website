import Link from "next/link";
import Events from "../components/Events.jsx";
import ShowCards from "../components/ShowCards.jsx";
import { getEvents, getShows } from "../../lib/content.js";
import { dict, paths } from "../../lib/i18n.js";
import { localNow } from "../../lib/time.js";

export default async function Home({ params }) {
  const { lang } = await params;
  const t = dict[lang];
  return (
    <>
      <h1>{t.homeTitle}</h1>
      <p className="subtitle">{t.homeSub}</p>

      <Events lang={lang} heading={t.upcoming} events={getEvents(lang)} mode="upcoming" buildNow={localNow()} limit={5} />
      <p><Link href={`/${lang}/${paths[lang].calendar}/`}>{t.fullCalendar}</Link></p>

      <h2>{t.projects}</h2>
      <ShowCards lang={lang} shows={getShows(lang)} />
    </>
  );
}
