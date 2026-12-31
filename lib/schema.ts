import type {
  BlogPosting,
  BreadcrumbList,
  CollectionPage,
  CreativeWork,
  FAQPage,
  Graph,
  Person,
  ProfilePage,
  SoftwareApplication,
  Thing,
  VideoGame,
  WebPage,
  WebSite,
} from "schema-dts";
import {
  certifications,
  education,
  knowsAbout,
  personalInfo,
  publishedCaseStudies,
  site,
  targetRoles,
  type CaseStudy,
} from "./content";
import type { FaqItem } from "./faq";
import { articlePath, getTopic, type Article } from "./articles";
import { playPath } from "./play";

export const absoluteUrl = (path: string) => new URL(path, site.url).href;

export const PERSON_ID = absoluteUrl("/#person");
export const WEBSITE_ID = absoluteUrl("/#website");

const personRef = { "@id": PERSON_ID } as const;

const university = {
  "@type": "CollegeOrUniversity",
  name: "University of Milano-Bicocca",
  url: "https://www.unimib.it",
  sameAs: "https://en.wikipedia.org/wiki/University_of_Milano-Bicocca",
} as const;

export const caseStudyPath = (slug: string) => `/work/${slug}`;
const caseStudyId = (slug: string) => absoluteUrl(`${caseStudyPath(slug)}#work`);

export function personNode(): Person {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: personalInfo.name,
    url: site.url,
    image: absoluteUrl("/images/portrait.jpg"),
    email: `mailto:${personalInfo.email}`,
    jobTitle: personalInfo.jobTitles,
    description: personalInfo.summary,
    address: {
      "@type": "PostalAddress",
      addressLocality: personalInfo.locality,
      addressRegion: personalInfo.region,
      addressCountry: personalInfo.countryCode,
    },
    alumniOf: university,
    hasOccupation: personalInfo.jobTitles.map((name) => ({
      "@type": "Occupation",
      name,
      occupationLocation: [
        { "@type": "City", name: "Milan" },
        { "@type": "City", name: "Turin" },
        { "@type": "Country", name: "Italy" },
      ],
      skills: knowsAbout.slice(0, 12).map((k) => k.name).join(", "),
    })),
    hasCredential: [
      ...education.map((e) => ({
        "@type": "EducationalOccupationalCredential" as const,
        credentialCategory: "degree",
        name: e.degree,
        educationalLevel: "Master's degree (EQF level 7)",
        description: `${e.format}. Coursework: ${e.coursework.join(", ")}.`,
        recognizedBy: university,
      })),
      ...certifications.map((c) => ({
        "@type": "EducationalOccupationalCredential" as const,
        credentialCategory: "certificate",
        name: c.name,
        recognizedBy: { "@type": "Organization" as const, name: c.issuer },
      })),
    ],
    knowsAbout: knowsAbout.map(
      (k): Thing =>
        k.sameAs ? { "@type": "Thing", name: k.name, sameAs: k.sameAs } : k.name,
    ),
    knowsLanguage: personalInfo.languages.map((l) => ({
      "@type": "Language",
      name: l.name,
      alternateName: l.code,
    })),
    makesOffer: targetRoles.map((role) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: role.title,
        description: role.pitch,
        provider: personRef,
      },
      areaServed: personalInfo.serviceArea,
    })),
    sameAs: [personalInfo.github, personalInfo.linkedin].filter(Boolean),
  };
}

export function websiteNode(): WebSite {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: site.url,
    name: personalInfo.name,
    description: site.description,
    inLanguage: "en",
    publisher: personRef,
  };
}

export function profilePageNode(): ProfilePage {
  return {
    "@type": "ProfilePage",
    "@id": absoluteUrl("/#profilepage"),
    url: site.url,
    name: site.title,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: personRef,
    about: personRef,
  };
}

export function caseStudyNode(c: CaseStudy): SoftwareApplication | CreativeWork {
  const common = {
    "@id": caseStudyId(c.slug),
    name: c.name,
    alternateName: c.tagline,
    description: c.summary,
    url: c.url ?? absoluteUrl(caseStudyPath(c.slug)),
    mainEntityOfPage: absoluteUrl(caseStudyPath(c.slug)),
    image: absoluteUrl(c.image ?? site.ogImage),
    keywords: c.keywords.join(", "),
    creator: personRef,
    author: personRef,
    creativeWorkStatus: c.status,
    ...(c.demo
      ? {
          video: c.demo.map((d) => ({
            "@type": "VideoObject" as const,
            name: `${c.name}: ${d.title}`,
            description: d.caption,
            contentUrl: absoluteUrl(d.src),
            thumbnailUrl: d.poster ? absoluteUrl(d.poster) : undefined,
            // Google wants a full datetime with a timezone; content keeps plain dates (Milan time).
            uploadDate: /T/.test(d.uploaded) ? d.uploaded : `${d.uploaded}T12:00:00+01:00`,
            duration: d.duration,
          })),
        }
      : {}),
  };

  if (c.schemaType === "CreativeWork") {
    return {
      "@type": "CreativeWork",
      ...common,
      genre: c.category,
      about: c.keywords.map((name) => ({ "@type": "Thing", name })),
    };
  }

  return {
    "@type": c.schemaType,
    ...common,
    applicationCategory: c.applicationCategory,
    operatingSystem: c.operatingSystem ?? "Web",
    featureList: c.featureList,
  } as SoftwareApplication;
}

export function caseStudyPageNode(c: CaseStudy): WebPage {
  return {
    "@type": "WebPage",
    "@id": absoluteUrl(caseStudyPath(c.slug)),
    url: absoluteUrl(caseStudyPath(c.slug)),
    name: `${c.name} case study — ${c.tagline}`,
    description: c.summary,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": caseStudyId(c.slug) },
    author: personRef,
  };
}

export function faqPageNode(items: Pick<FaqItem, "question" | "answer">[], path: string): FAQPage {
  return {
    "@type": "FAQPage",
    "@id": absoluteUrl(`${path}#faq`),
    url: absoluteUrl(path),
    isPartOf: { "@id": WEBSITE_ID },
    author: personRef,
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer, author: personRef },
    })),
  };
}

export function breadcrumbNode(crumbs: { name: string; path: string }[]): BreadcrumbList {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** A game playable on the site, at /play/<slug>. */
export function videoGameNode(c: CaseStudy): VideoGame {
  const url = absoluteUrl(playPath(c.slug));
  return {
    "@type": "VideoGame",
    "@id": `${url}#game`,
    name: c.name,
    alternateName: c.tagline,
    description: c.summary,
    url,
    mainEntityOfPage: url,
    sameAs: c.play?.src,
    image: absoluteUrl(c.image ?? site.ogImage),
    author: personRef,
    creator: personRef,
    publisher: personRef,
    applicationCategory: "Game",
    operatingSystem: "Web browser",
    gamePlatform: c.play?.device === "computer" ? ["Web browser on a computer"] : ["Web browser", "Mobile web"],
    playMode: "SinglePlayer",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", availability: "https://schema.org/InStock" },
    keywords: c.keywords.join(", "),
    isPartOf: { "@id": WEBSITE_ID },
    subjectOf: { "@id": caseStudyId(c.slug) },
  };
}

/** An Insights article, authored and published by the Person. */
export function articleNode(a: Article): BlogPosting {
  const url = absoluteUrl(articlePath(a.slug));
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: a.title,
    description: a.description,
    url,
    mainEntityOfPage: url,
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    inLanguage: "en",
    author: personRef,
    publisher: personRef,
    image: absoluteUrl("/images/portrait.jpg"),
    articleSection: getTopic(a.topic)?.title,
    keywords: a.keywords.join(", "),
    wordCount: a.words,
    isPartOf: { "@id": WEBSITE_ID },
    about: a.keywords.slice(0, 4).map((name) => ({ "@type": "Thing", name })),
    mentions: a.caseStudies.map((slug) => ({ "@id": caseStudyId(slug) })),
  };
}

/** The questions answered at the end of an article. */
export function articleFaqNode(a: Article): FAQPage {
  const path = articlePath(a.slug);
  return {
    "@type": "FAQPage",
    "@id": absoluteUrl(`${path}#faq`),
    url: absoluteUrl(path),
    isPartOf: { "@id": WEBSITE_ID },
    author: personRef,
    mainEntity: a.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a, author: personRef },
    })),
  };
}

/** A listing of articles (the Insights hub or a topic page). */
export function articleCollectionNode(path: string, name: string, description: string, list: Article[]): CollectionPage {
  return {
    "@type": "CollectionPage",
    "@id": absoluteUrl(path),
    url: absoluteUrl(path),
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    author: personRef,
    hasPart: list.map((a) => ({ "@id": `${absoluteUrl(articlePath(a.slug))}#article` })),
  };
}

/** Nodes present on every page: the Person and WebSite entities. */
export const baseNodes = () => [personNode(), websiteNode()];

/** Every published product, each linked back to the Person via `creator`. */
export const allCaseStudyNodes = () => publishedCaseStudies.map(caseStudyNode);

export function graph(nodes: Graph["@graph"]): Graph {
  return { "@context": "https://schema.org", "@graph": nodes };
}
