// JSON-LD builders for schema.org. Pages render the result with <JsonLd>.

export const SITE_URL = "https://xn--profi-fitnessgerte-0tb.de";

export const ORG_ID = `${SITE_URL}/ueber-uns#organization`;
export const PARENT_ORG_ID = `${SITE_URL}/ueber-uns#hersteller`;

type Thing = Record<string, unknown>;

export function organization(): Thing {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Telju Fitness BeNeLux B.V.",
    alternateName: "Telju Fitness",
    legalName: "Telju Fitness BeNeLux B.V.",
    url: "https://www.telju.de",
    description:
      "Hersteller gewerblicher Fitnessgeräte aus Spanien (seit 1985) mit Direktvertrieb an Fitnessstudios in Deutschland, Österreich, den Niederlanden und Belgien.",
    foundingDate: "2023",
    founder: [
      { "@type": "Person", name: "Damian Stal" },
      { "@type": "Person", name: "Jan Willem van der Klis", alternateName: "Jay Whey" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Havenkant 2",
      postalCode: "4781 AA",
      addressLocality: "Moerdijk",
      addressCountry: "NL",
    },
    vatID: "NL866112881B01",
    areaServed: ["DE", "AT", "NL", "BE", "LU"],
    numberOfEmployees: { "@type": "QuantitativeValue", minValue: 20 },
    knowsLanguage: ["de", "nl", "en", "es"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      url: `${SITE_URL}/kontakt`,
      availableLanguage: ["de", "nl", "en", "es"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "08:00",
        closes: "19:00",
      },
    },
    parentOrganization: {
      "@type": "Organization",
      "@id": PARENT_ORG_ID,
      name: "Telju Fitness S.L.",
      foundingDate: "1985",
      founder: { "@type": "Person", name: "Juan José López Nombela" },
      foundingLocation: { "@type": "Place", name: "Alcabón, Toledo, Spanien" },
    },
    sameAs: [
      "https://www.linkedin.com/company/telju-deutschland/",
      "https://www.instagram.com/telju.de/",
      "https://www.youtube.com/@TeljuFitness_NL",
    ],
  };
}

export type Author = {
  slug: string;
  name: string;
  alternateName: string;
  jobTitle: string;
  description: string;
  sameAs: string[];
  knowsAbout: string[];
};

export const JAY_WHEY: Author = {
  slug: "jay-whey",
  name: "Jay Whey",
  alternateName: "Jan Willem van der Klis",
  jobTitle: "CMO, Telju Fitness BeNeLux B.V.",
  description:
    "Jay Whey (Jan Willem van der Klis) ist CMO und Mitgründer von Telju Fitness BeNeLux B.V. und schreibt über Bauart, Kennwerte und Haltbarkeit gewerblicher Fitnessgeräte.",
  sameAs: [
    "https://jaywhey.nl/",
    "https://www.instagram.com/jay_whey/",
    "https://www.linkedin.com/in/jan-willem-jay-whey-van-der-klis-1b3b89403/",
  ],
  knowsAbout: [
    "Gewerbliche Fitnessgeräte",
    "Kraftgeräte",
    "Cardiogeräte",
    "Plate-Loaded-Geräte",
    "Fitnessstudio-Ausstattung",
  ],
};

export function authorUrl(author: Author): string {
  return `${SITE_URL}/autor/${author.slug}`;
}

export function person(author: Author): Thing {
  return {
    "@type": "Person",
    "@id": `${authorUrl(author)}#person`,
    name: author.name,
    alternateName: author.alternateName,
    jobTitle: author.jobTitle,
    description: author.description,
    url: authorUrl(author),
    sameAs: author.sameAs,
    knowsAbout: author.knowsAbout,
    worksFor: { "@id": ORG_ID, "@type": "Organization", name: "Telju Fitness BeNeLux B.V." },
  };
}

export type Faq = { q: string; a: string };

export function faqPage(items: Faq[]): Thing {
  return {
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbs(items: Crumb[]): Thing {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

/** Wraps nodes in one @graph document, ready for a ld+json script tag. */
export function graph(...nodes: Thing[]): string {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
}

export type PageDoc = {
  type: "WebPage" | "Article";
  path: string;
  headline: string;
  description: string;
  datePublished: string; // ISO date
  dateModified: string; // ISO date
  author: Author;
};

/** WebPage (money page) or Article node with author, publisher and dates. */
export function pageDoc(doc: PageDoc): Thing {
  const url = `${SITE_URL}${doc.path}`;
  return {
    "@type": doc.type,
    "@id": `${url}#${doc.type.toLowerCase()}`,
    url,
    headline: doc.headline,
    ...(doc.type === "WebPage" ? { name: doc.headline } : {}),
    description: doc.description,
    datePublished: doc.datePublished,
    dateModified: doc.dateModified,
    inLanguage: "de-DE",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Person", "@id": `${authorUrl(doc.author)}#person`, name: doc.author.name, url: authorUrl(doc.author) },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: "Telju Fitness BeNeLux B.V." },
  };
}

export type PostDoc = {
  path: string;
  headline: string;
  description: string;
  datePublished: string; // ISO date
  dateModified: string; // ISO date
  author: Author;
  /** Site-relative image path, e.g. /img/x.webp. */
  image?: string;
  keywords?: string[];
};

/** BlogPosting node for a post, with author, publisher, dates and the page it belongs to. */
export function blogPosting(doc: PostDoc): Thing {
  const url = `${SITE_URL}${doc.path}`;
  return {
    "@type": "BlogPosting",
    "@id": `${url}#blogposting`,
    url,
    headline: doc.headline,
    description: doc.description,
    datePublished: doc.datePublished,
    dateModified: doc.dateModified,
    inLanguage: "de-DE",
    ...(doc.image ? { image: `${SITE_URL}${doc.image}` } : {}),
    ...(doc.keywords?.length ? { keywords: doc.keywords.join(", ") } : {}),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "Profi-Fitnessgeräte", url: SITE_URL },
    author: { "@type": "Person", "@id": `${authorUrl(doc.author)}#person`, name: doc.author.name, url: authorUrl(doc.author) },
    publisher: { "@type": "Organization", "@id": ORG_ID, name: "Telju Fitness BeNeLux B.V." },
  };
}
