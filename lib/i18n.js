export const LANGS = ["sl", "en"];
export const intlLocale = { sl: "sl-SI", en: "en-GB" };

// URL folder names per language (/sl/koledar/ <-> /en/calendar/). Each name needs a matching folder in app/[lang]/.
export const paths = {
  sl: { performances: "predstave", projects: "projekti", workshops: "delavnice", calendar: "koledar", contacts: "kontakti" },
  en: { performances: "performances", projects: "projects", workshops: "workshops", calendar: "calendar", contacts: "contacts" },
};

// The "type" a show has in the CMS. Each is also a key in `paths` and `dict`, and gets its own menu tab and list page.
export const SHOW_TYPES = ["performances", "projects", "workshops"];

// Filters per show type, in button order. Stored in CMS field categories_<type>; labels are in dict.categories.
export const CATEGORIES = {
  performances: ["hits", "children", "recent", "past"],
  workshops: ["current", "past"],
};

// For a page folder that belongs to one language: build it only under that /<lang>/.
// Next calls this once per language and refuses an empty result, so it sets `lang` itself instead of filtering.
export const onlyIn = (lang, list = [{}]) => () => list.map((p) => ({ ...p, lang }));

// Interface texts. Show and event content comes from the CMS, not from here.
export const dict = {
  sl: {
    performances: "Predstave",
    projects: "Projekti",
    workshops: "Delavnice",
    calendar: "Koledar",
    contacts: "Kontakti",
    upcoming: "Prihajajoče izvedbe",
    past: "Pretekle izvedbe",
    fullCalendar: "Celoten koledar →",
    registration: "Prijava",
    targetGroup: "Ciljna skupina",
    price: "Cena",
    free: "Brezplačno",
    morePdf: "Več o predstavi (PDF)",
    riderPdf: "Tehnični rider (PDF)",
    contributors: "Sodelujoči:",
    funders: "Z denarno podporo:",
    prevPhoto: "Prejšnja fotografija",
    nextPhoto: "Naslednja fotografija",
    photo: "fotografija",
    homeTitle: "Mi smo kr’ eni… ampak nas je ful!",
    homeSub: "Kulturno umetniško društvo Ljud",
    all: "Vse",
    categories: { hits: "Stari hiti", children: "Otroške", recent: "Novejše", current: "Aktualne", past: "Pretekle" },
  },
  en: {
    performances: "Performances",
    projects: "Projects",
    workshops: "Workshops",
    calendar: "Calendar",
    contacts: "Contacts",
    upcoming: "Upcoming dates",
    past: "Past dates",
    fullCalendar: "Full calendar →",
    registration: "Booking",
    targetGroup: "Target group",
    price: "Price",
    free: "Free",
    morePdf: "More about the performance (PDF)",
    riderPdf: "Technical rider (PDF)",
    contributors: "Contributors:",
    funders: "With the support of:",
    prevPhoto: "Previous photo",
    nextPhoto: "Next photo",
    photo: "photo",
    homeTitle: "KUD Ljud",
    homeSub: "We believe in theatre as a “living” phenomenon that must be in direct contact with the present times.",
    all: "All",
    categories: { hits: "Old favourites", children: "For children", recent: "Recent", current: "Current", past: "Past" },
  },
};
