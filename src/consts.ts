import type { INavigationLink } from "./models/navigation-link.model.ts";

export const SITE_DOMAIN = "https://ngbaguette.angulardevs.fr";

export const SITE_TITLE = "NG BAGUETTE CONF 2027";
export const SITE_ACRONYM = "NG Baguette Conf";
export const SITE_DESCRIPTION = "French cooked Angular conference";
export const EVENT_START_TIME = "9h00";
export const EVENT_END_TIME = "18h00";
export const EVENT_DATE = "2027-05-28";
export const CFP_START_DATE = "2026-11-02";
export const CFP_END_DATE = "2027-01-09T23:59:59+01:00"; // Saturday midnight, Paris time
export const OPEN_PROGRAM_DATE = "2027-02-15"; // Date when the agenda will be made public
export const SPONSOR_ENDING_RESEARCH_DATE = "2027-04-20";
export const EVENT_YEAR = new Date(EVENT_DATE).getFullYear();
export const BLIND_TICKET_PRICE = 79; // in euros
export const BLIND_TICKET_QUANTITY = 30;
export const OPEN_BLIND_TICKET_SALE_DATE = "2026-10-05";
export const BLIND_TICKET_SOLD_OUT: boolean = false;
export const TICKET_PRICE = 99; // in euros
export const OPEN_TICKET_SALE_DATE = OPEN_BLIND_TICKET_SALE_DATE;
export const TICKET_SOLD_OUT: boolean = false;
export const LATE_TICKET_PRICE = 119; // in euros
export const OPEN_LATE_TICKET_SALE_DATE = "2027-04-12";
export const CLOSE_TICKET_SALE_DATE = "2027-05-14";
export const LATE_TICKET_SOLD_OUT: boolean = false;
export const ENABLE_LATE_TICKET: boolean = true;
// export const WORKSHOP_TICKET_PRICE = 500; // in euros
// export const OPEN_WORKSHOP_TICKET_SALE_DATE = "2027-02-01";
// export const WORKSHOP_TICKET_SOLD_OUT: boolean = false;

// Trigger (awaiting, open, closed)

export const TICKETING_TRIGGER_EVENT: "awaiting" | "open" | "closed" = "open";
export const SPONSORSHIP_BROCHURE_URL = {
  en: "/pdf/dossier-sponsoring-ngbaguette-2027.pdf",
  fr: "/pdf/dossier-sponsoring-ngbaguette-2027.pdf",
};

export const ADDRESS = {
  streetAddress: "4, place Jussieu",
  addressLocality: "Paris",
  addressRegion: "Paris",
  postalCode: "75005",
  addressCountry: "France",
};

export const NAVIGATION_LINKS: Record<string, INavigationLink[]> = {
  en: [
    {
      title: "Schedule",
      href: "/schedule",
      condition: () => new Date() >= new Date(OPEN_PROGRAM_DATE),
    },
    { title: "Sponsors", href: "/sponsors" },
    {
      title: "CFP",
      href: "/cfp",
      condition: () => new Date() <= new Date(CFP_END_DATE),
    },
    { title: "About", href: "/about" },
    { title: "CoC", href: "/coc" },

    { title: "Venue", href: "/venue" },
  ],
  fr: [
    {
      title: "Agenda",
      href: "/schedule",
      condition: () => new Date() >= new Date(OPEN_PROGRAM_DATE),
    },
    { title: "Sponsors", href: "/sponsors" },
    {
      title: "CFP",
      href: "/cfp",
      condition: () => new Date() <= new Date(CFP_END_DATE),
    },
    { title: "A propos", href: "/about" },
    { title: "CoC", href: "/coc" },

    { title: "Lieu", href: "/venue" },
  ],
};

export const SOCIAL_LINKS = {
  twitter: "https://x.com/AngularDevsFr",
  bluesky: "https://bsky.app/profile/angulardevs.fr",
  linkedin: "https://www.linkedin.com/company/angular-devs-france",
};

/** Past editions – add a new entry each year with the archive URL(s) per locale */
export const PAST_EDITIONS: Array<{
  year: number;
  url: Record<string, string>;
}> = [
  {
    year: 2025,
    url: {
      en: "https://2025-ngbaguette.angulardevs.fr/en/",
      fr: "https://2025-ngbaguette.angulardevs.fr/fr/",
    },
  },
  {
    year: 2026,
    url: {
      en: "https://2026-ngbaguette.angulardevs.fr/en/",
      fr: "https://2026-ngbaguette.angulardevs.fr/fr/",
    },
  },
];

export const CFP_LINK = "https://conference-hall.io/ng-baguette-conf-2027";
export const HELLOASSO_LINK =
  "https://www.helloasso.com/associations/angular-nexus/evenements/ng-baguette-conf-2027";

export const SPONSORS: Array<{ name: string; photos: string; url: string }> = [
  // {
  //   name: "House of Angular",
  //   photos: "/sponsors/house-of-angular.png",
  //   url: "https://houseofangular.io/",
  // },
  // {
  //   name: "Takima",
  //   photos: "/sponsors/takima.png",
  //   url: "https://www.takima.fr/",
  // },
  // {
  //   name: "Sekoia",
  //   photos: "/sponsors/sekoia-dark.svg",
  //   url: "https://sekoia.io/",
  // },
  // {
  //   name: "Criteo",
  //   photos: "/sponsors/Criteo-Logo-1C-Black.svg",
  //   url: "https://www.criteo.com/",
  // },
];
export const PARTENERS: Array<{ name: string; photos: string; url: string }> = [
  // {
  //   name: "Angular Love",
  //   photos: "/sponsors/angular-love.svg",
  //   url: "https://angular.love/",
  // },
  // {
  //   name: "Paris Angular",
  //   photos: "/sponsors/paris-angular.png",
  //   url: "https://www.meetup.com/paris-angular/",
  // },
];
