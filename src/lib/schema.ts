import type { CityGroup, Station } from "@/lib/locations"

/**
 * JSON-LD builders.
 *
 * Only facts present in the codebase are emitted. In particular:
 *  - no street address is claimed for FloriGas Inc, because none exists in the
 *    project; `areaServed` carries the geography instead
 *  - per-station phone numbers and prices are omitted, since every record in
 *    the export shares one placeholder value
 */

export const SITE_URL = "https://florigas.us"
export const ORG_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

export const CONTACT = {
  local: "+1-305-637-9262",
  tollFree: "+1-888-814-0365",
  email: "info@florigas.us",
} as const

/**
 * Head office, taken from the company's verified Google Business Profile.
 * It must stay byte-identical to the address and phone shown there: Google
 * cross-references the two, and a mismatch weakens local ranking.
 */
export const HQ = {
  streetAddress: "2540 NW 29th Ave",
  addressLocality: "Miami",
  addressRegion: "FL",
  postalCode: "33142",
  addressCountry: "US",
} as const

/** Head office coordinates, from the Business Profile's map pin. */
export const HQ_GEO = { latitude: 25.7996, longitude: -80.2422283 } as const

/**
 * Canonical Google Maps URL for the business, built from the listing's CID.
 * Used as both `hasMap` and a `sameAs` entry: it is the statement that this
 * website and that Business Profile are one and the same entity, which is
 * what lets the city pages draw on the profile's local authority.
 */
export const GOOGLE_MAPS_URL =
  "https://maps.google.com/?cid=8246693722136589093"

type Json = Record<string, unknown>

/**
 * Typed as LocalBusiness (a subtype of Organization) now that a real, verified
 * street address exists, so every `{ "@id": ORG_ID }` reference elsewhere still
 * resolves. LocalBusiness carries a PostalAddress, which is materially stronger
 * for local ranking than areaServed alone.
 *
 * No `aggregateRating` is emitted. The company has 88 Google reviews, but
 * Google's structured-data policy forbids a site marking up ratings about
 * itself, and copying Google's own score into the page would breach it.
 */
export function organizationSchema(): Json {
  return {
    "@type": "LocalBusiness",
    "@id": ORG_ID,
    name: "FloriGas",
    legalName: "FloriGas Inc",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/footer-logo.png`,
    },
    image: `${SITE_URL}/hero-section-background.png`,
    description:
      "FloriGas Inc is a full-service propane supplier providing residential and commercial propane delivery, tank installation, safety inspections and propane refill and exchange across Florida, Georgia, Texas and South Carolina.",
    email: CONTACT.email,
    telephone: CONTACT.local,
    address: {
      "@type": "PostalAddress",
      ...HQ,
    },
    geo: {
      "@type": "GeoCoordinates",
      ...HQ_GEO,
    },
    hasMap: GOOGLE_MAPS_URL,
    sameAs: [GOOGLE_MAPS_URL],
    areaServed: ["Florida", "Georgia", "Texas", "South Carolina"].map((name) => ({
      "@type": "State",
      name,
    })),
    knowsAbout: [
      "Propane delivery",
      "Propane tank installation",
      "Propane refill",
      "Propane tank exchange",
      "Commercial propane supply",
      "Propane safety inspection",
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: CONTACT.tollFree,
        contactType: "customer service",
        email: CONTACT.email,
        areaServed: "US",
        availableLanguage: ["English", "Spanish"],
      },
      {
        "@type": "ContactPoint",
        telephone: CONTACT.local,
        contactType: "sales",
        areaServed: "US",
        availableLanguage: ["English", "Spanish"],
      },
    ],
  }
}

export function websiteSchema(): Json {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "FloriGas",
    publisher: { "@id": ORG_ID },
    inLanguage: "en-US",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/find-location/results?search={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  }
}

export interface ServiceSchemaInput {
  name: string
  description: string
  url: string
  serviceType: string
  offers?: string[]
}

export function serviceSchema(input: ServiceSchemaInput): Json {
  return {
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: input.url,
    serviceType: input.serviceType,
    provider: { "@id": ORG_ID },
    areaServed: ["Florida", "Georgia", "Texas", "South Carolina"].map((name) => ({
      "@type": "State",
      name,
    })),
    ...(input.offers?.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: `${input.name} options`,
            itemListElement: input.offers.map((offer) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: offer },
            })),
          },
        }
      : {}),
  }
}

export interface FaqEntry {
  question: string
  answer: string
}

export function faqSchema(entries: FaqEntry[]): Json {
  return {
    "@type": "FAQPage",
    mainEntity: entries.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  }
}

export function breadcrumbSchema(
  trail: Array<{ name: string; path: string }>
): Json {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path}`,
    })),
  }
}

export function webPageSchema(input: {
  name: string
  description: string
  path: string
}): Json {
  return {
    "@type": "WebPage",
    "@id": `${SITE_URL}${input.path}#webpage`,
    url: `${SITE_URL}${input.path}`,
    name: input.name,
    description: input.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-US",
  }
}

/** A single propane retail location. Phone and price are deliberately absent. */
function stationSchema(station: Station): Json {
  return {
    "@type": "GasStation",
    name: station.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: station.streetAddress || undefined,
      addressLocality: station.city,
      addressRegion: station.state,
      postalCode: station.zipCode || undefined,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: station.lat,
      longitude: station.lng,
    },
    ...(station.services.length
      ? {
          makesOffer: station.services.map((service) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: service },
          })),
        }
      : {}),
  }
}

/**
 * Locations in one city, as an ItemList so each entry stays addressable.
 * `shown` must be exactly the stations rendered on the page: Google requires
 * structured data to describe visible content.
 */
export function cityLocationsSchema(
  city: CityGroup,
  path: string,
  shown: Station[]
): Json {
  return {
    "@type": "ItemList",
    "@id": `${SITE_URL}${path}#locations`,
    name: `Propane locations in ${city.cityName}, ${city.state}`,
    numberOfItems: shown.length,
    itemListElement: shown.map((station, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: stationSchema(station),
    })),
  }
}

/** Wraps nodes in a single @graph so they can cross-reference by @id. */
export function graph(nodes: Json[]): Json {
  return { "@context": "https://schema.org", "@graph": nodes }
}
