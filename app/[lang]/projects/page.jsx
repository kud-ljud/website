import ShowCards from "../../components/ShowCards.jsx";
import { getShows } from "../../../lib/content.js";
import { dict, onlyIn } from "../../../lib/i18n.js";

export const generateStaticParams = onlyIn("en");

export async function generateMetadata({ params }) {
  return { title: dict[(await params).lang].projects };
}

export default async function Projects({ params }) {
  const { lang } = await params;
  return (
    <>
      <h1>{dict[lang].projects}</h1>
      <ShowCards lang={lang} shows={getShows(lang)} />
    </>
  );
}
