import { onlyIn } from "../../../../lib/i18n.js";
import { showParams } from "../../projects/[slug]/page.jsx";

// Slovenian address of /en/projects/<slug>/: same page, built only under /sl/.
export { default, generateMetadata } from "../../projects/[slug]/page.jsx";
export const dynamicParams = false;
export const generateStaticParams = onlyIn("sl", showParams());
