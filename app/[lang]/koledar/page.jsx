import { onlyIn } from "../../../lib/i18n.js";

// Slovenian address of /en/calendar/: same page, built only under /sl/.
export { default, generateMetadata } from "../calendar/page.jsx";
export const generateStaticParams = onlyIn("sl");
