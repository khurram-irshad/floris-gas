import { MetadataRoute } from "next"
import { cities, getStates } from "@/lib/locations"

const baseUrl = "https://florigas.us"

/**
 * `lastmod` dates are fixed constants rather than `new Date()`.
 *
 * Stamping every URL with the build time tells Google that all 564 pages
 * changed on every deploy, even when none did. Search engines learn to
 * discount a `lastmod` that always says "everything just changed", and it
 * removes any way to signal which pages genuinely updated.
 *
 * Bump these by hand when the corresponding content actually changes:
 *  - CONTENT_UPDATED: copy or layout changes to the static marketing pages
 *  - LOCATIONS_UPDATED: a new export of gas-stations-geocoded.json
 */
const CONTENT_UPDATED = new Date("2026-12-02T00:00:00.000Z")
const LOCATIONS_UPDATED = new Date("2026-12-02T00:00:00.000Z")

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = CONTENT_UPDATED

  const core: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified, changeFrequency: "monthly", priority: 1 },
    {
      url: `${baseUrl}/commercial`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/residential`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/propane`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/sell-propane`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/find-location`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ]

  const statePages: MetadataRoute.Sitemap = getStates().map((state) => ({
    url: `${baseUrl}/propane/${state.stateSlug}`,
    lastModified: LOCATIONS_UPDATED,
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  // Cities with more locations get a higher priority so crawl budget lands on
  // the pages most likely to satisfy a local query.
  const cityPages: MetadataRoute.Sitemap = cities.map((city) => ({
    url: `${baseUrl}/propane/${city.stateSlug}/${city.citySlug}`,
    lastModified: LOCATIONS_UPDATED,
    changeFrequency: "monthly",
    priority: city.stations.length >= 20 ? 0.7 : city.stations.length >= 5 ? 0.6 : 0.5,
  }))

  return [...core, ...statePages, ...cityPages]
}
