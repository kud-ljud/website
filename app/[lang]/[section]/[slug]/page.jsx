import Carousel from "../../../components/Carousel.jsx";
import Events from "../../../components/Events.jsx";
import Pin from "../../../components/Pin.jsx";
import { funders, getEvents, getShow, getShows, renderMarkdown } from "../../../../lib/content.js";
import { dict, paths } from "../../../../lib/i18n.js";
import { localNow } from "../../../../lib/time.js";
import s from "./show.module.css";

export const dynamicParams = false; // only pages that exist at build time

// Each show is built only under its own type's address (/sl/predstave/<slug>/, /en/workshops/<slug>/ ...).
export const generateStaticParams = ({ params: { lang } }) =>
  getShows(lang).map((show) => ({ section: paths[lang][show.type], slug: show.slug }));

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  return { title: getShow(lang, slug).title };
}

export default async function Show({ params }) {
  const { lang, slug } = await params;
  const t = dict[lang];
  const show = getShow(lang, slug);
  const buildNow = localNow();
  const events = getEvents(lang).filter((e) => e.slug === show.slug);
  const photos = [show.cover, ...(show.gallery ?? [])].filter(Boolean); // main photo is the first slide
  const shownFunders = (show.funders ?? []).map((n) => funders.find((f) => f.name === n)).filter(Boolean);
  const hasFacts = Boolean(show.target_group || show.free || show.price);
  const hasDates = hasFacts || Boolean(show.registration) || events.length > 0; // decides if the right column exists

  return (
    <article className={hasDates ? `${s.show} ${s.hasDates}` : s.show}>
      <div className={s.head}>
        <h1 className={s.title}>{show.title}</h1>
        {show.subtitle && <p className="subtitle">{show.subtitle}</p>}
      </div>

      {photos.length > 0 && (
        <Pin className={s.photos}>
          <Carousel images={photos} title={show.title} labels={{ prev: t.prevPhoto, next: t.nextPhoto, photo: t.photo }} />
        </Pin>
      )}

      <div className={s.main}>
        <div className={s.desc} dangerouslySetInnerHTML={{ __html: renderMarkdown(show.body) }} />
        {(show.links?.length > 0 || show.pdf_more || show.pdf_rider) && (
          <ul className={s.links}>
            {show.links?.map((l) => <li key={l.url}><a className={s.link} href={l.url}>{l.label}</a></li>)}
            {show.pdf_more && <li><a className={s.link} href={show.pdf_more}>{t.morePdf}</a></li>}
            {show.pdf_rider && <li><a className={s.link} href={show.pdf_rider}>{t.riderPdf}</a></li>}
          </ul>
        )}

        {show.people?.length > 0 && (
          <section className={s.people}>
            {t.contributors}
            <p className={s.labels}>
              {show.people.map((p) => (
                <span className={s.label} key={p.name}>
                  {p.name}
                  {p.role && <span className={s.role}> · {p.role}</span>}
                </span>
              ))}
            </p>
          </section>
        )}

        {shownFunders.length > 0 && (
          <section className={s.funders}>
            {t.funders}
            <ul>
              {shownFunders.map((f) => {
                const inner = f.logo ? <img src={f.logo} alt={f.name} /> : f.name;
                return <li key={f.name}>{f.url ? <a href={f.url}>{inner}</a> : inner}</li>;
              })}
            </ul>
          </section>
        )}
      </div>

      <aside className={s.datesCol}>
        <Pin className={`box ${s.datesBox}`}>
          {hasFacts && (
            <dl className={s.facts}>
              {show.target_group && <div className={s.fact}><dt>{t.targetGroup}</dt><dd>{show.target_group}</dd></div>}
              {(show.free || show.price) && <div className={s.fact}><dt>{t.price}</dt><dd>{show.free ? t.free : show.price}</dd></div>}
            </dl>
          )}
          <Events lang={lang} compact heading={t.upcoming} events={events} mode="upcoming" buildNow={buildNow} showTitle={false} />
          {show.registration && (
            <div className={s.slip}>
              <div className={`marker ${s.slipTitle}`}>{t.registration}</div>
              <p className={`pre ${s.slipText}`}>{show.registration}</p>
            </div>
          )}
        </Pin>
        <Events lang={lang} compact heading={t.past} events={events} mode="past" buildNow={buildNow} showTitle={false} collapsible />
      </aside>
    </article>
  );
}
