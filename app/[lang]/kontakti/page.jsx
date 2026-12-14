import { onlyIn } from "../../../lib/i18n.js";

// Slovenian address of /en/contacts/: same page, built only under /sl/.
export { default, generateMetadata } from "../contacts/page.jsx";
export const generateStaticParams = onlyIn("sl");
