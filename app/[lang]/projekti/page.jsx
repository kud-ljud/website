import { onlyIn } from "../../../lib/i18n.js";

// Slovenian address of /en/projects/: same page, built only under /sl/.
export { default, generateMetadata } from "../projects/page.jsx";
export const generateStaticParams = onlyIn("sl");
