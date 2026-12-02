import { MetadataRoute } from "next"
import { cities, getStates } from "@/lib/locations"

const baseUrl = "https://florigas.us"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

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
    lastModified,
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  // Cities with more locations get a higher priority so crawl budget lands on
  // the pages most likely to satisfy a local query.
  const cityPages: MetadataRoute.Sitemap = cities.map((city) => ({
    url: `${baseUrl}/propane/${city.stateSlug}/${city.citySlug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: city.stations.length >= 20 ? 0.7 : city.stations.length >= 5 ? 0.6 : 0.5,
  }))

  return [...core, ...statePages, ...cityPages]
}
