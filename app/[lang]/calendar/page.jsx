import Events from "../../components/Events.jsx";
import { getEvents } from "../../../lib/content.js";
import { dict, onlyIn } from "../../../lib/i18n.js";
import { localNow } from "../../../lib/time.js";

export const generateStaticParams = onlyIn("en");

export async function generateMetadata({ params }) {
  return { title: dict[(await params).lang].calendar };
}

export default async function Calendar({ params }) {
  const { lang } = await params;
  const t = dict[lang];
  const events = getEvents(lang);
  const buildNow = localNow();
  return (
    <>
      <h1>{t.calendar}</h1>
      <Events lang={lang} heading={t.upcoming} events={events} mode="upcoming" buildNow={buildNow} />
      <Events lang={lang} heading={t.past} events={events} mode="past" buildNow={buildNow} />
    </>
  );
}
