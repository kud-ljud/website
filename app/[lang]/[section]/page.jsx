import ShowFilter from "../../components/ShowFilter.jsx";
import { getShows } from "../../../lib/content.js";
import { CATEGORIES, SHOW_TYPES, dict, paths } from "../../../lib/i18n.js";

// One folder for /sl/predstave/, /sl/projekti/, /sl/delavnice/ and their /en/ addresses (names in `paths`).
export const dynamicParams = false;
export const generateStaticParams = ({ params: { lang } }) => SHOW_TYPES.map((type) => ({ section: paths[lang][type] }));
export const sectionType = (lang, section) => SHOW_TYPES.find((type) => paths[lang][type] === section);

export async function generateMetadata({ params }) {
  const { lang, section } = await params;
  return { title: dict[lang][sectionType(lang, section)] };
}

export default async function ShowList({ params }) {
  const { lang, section } = await params;
  const t = dict[lang];
  const type = sectionType(lang, section);
  // Only what the cards need goes to the browser, not the whole show text.
  const shows = getShows(lang)
    .filter((show) => show.type === type)
    .map((show) => ({
      slug: show.slug,
      type: show.type,
      title: show.title,
      subtitle: show.subtitle ?? null,
      cover: show.cover ?? null,
      categories: show[`categories_${type}`] ?? [], // a field for another type (ticked by mistake) is ignored
    }));
  // Only this type's categories, and only those some show actually uses.
  const filters = (CATEGORIES[type] ?? []).filter((c) => shows.some((show) => show.categories.includes(c)));
  return (
    <>
      <h1>{t[type]}</h1>
      <ShowFilter lang={lang} shows={shows} filters={filters.map((c) => [c, t.categories[c]])} allLabel={t.all} />
    </>
  );
}
