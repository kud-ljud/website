import { site } from "../../../lib/content.js";
import { dict, onlyIn } from "../../../lib/i18n.js";

export const generateStaticParams = onlyIn("en");

export async function generateMetadata({ params }) {
  return { title: dict[(await params).lang].contacts };
}

export default async function Contacts({ params }) {
  const { lang } = await params;
  return (
    <>
      <h1>{dict[lang].contacts}</h1>
      <p><strong>{site.fullName}</strong></p>
      <p className="pre">{site.address}</p>
      <p>T: {site.phone}<br />E: <a href={`mailto:${site.email}`}>{site.email}</a></p>
      {site.facebook && <p><a href={site.facebook}>Facebook</a></p>}
    </>
  );
}
