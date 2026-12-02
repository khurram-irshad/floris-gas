import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import Navigation from "@/components/layout/Navigation"
import Footer from "@/components/layout/Footer"
import JsonLd from "@/components/JsonLd"
import { getState, getStates } from "@/lib/locations"
import {
  breadcrumbSchema,
  CONTACT,
  graph,
  serviceSchema,
  webPageSchema,
} from "@/lib/schema"
import "../locations.css"

interface PageProps {
  params: Promise<{ state: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return getStates().map((state) => ({ state: state.stateSlug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { state: stateSlug } = await params
  const state = getState(stateSlug)
  if (!state) return {}

  const path = `/propane/${state.stateSlug}`
  const title = `Propane in ${state.stateName} | ${state.stationCount} Locations in ${state.cities.length} Cities | FloriGas`
  const description = `FloriGas propane refill, tank exchange and propane delivery across ${state.stateName}. Browse ${state.stationCount} locations in ${state.cities.length} ${state.stateName} cities.`

  return {
    title,
    description,
    metadataBase: new URL("https://florigas.us"),
    alternates: { canonical: `https://florigas.us${path}` },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: `https://florigas.us${path}`,
      siteName: "FloriGas",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: "https://florigas.us/hero-section-background.png",
          width: 1200,
          height: 630,
          alt: `FloriGas propane locations in ${state.stateName}`,
        },
      ],
    },
  }
}

export default async function StatePage({ params }: PageProps) {
  const { state: stateSlug } = await params
  const state = getState(stateSlug)
  if (!state) notFound()

  const path = `/propane/${state.stateSlug}`

  // Group cities by first letter for a scannable index.
  const alphabet = new Map<string, typeof state.cities>()
  for (const city of state.cities) {
    const letter = city.cityName.charAt(0).toUpperCase()
    const bucket = alphabet.get(letter)
    if (bucket) bucket.push(city)
    else alphabet.set(letter, [city])
  }

  const topCities = [...state.cities]
    .sort((a, b) => b.stations.length - a.stations.length)
    .slice(0, 12)

  return (
    <div className="loc-page">
      <JsonLd
        data={graph([
          webPageSchema({
            name: `Propane in ${state.stateName}`,
            description: `FloriGas propane locations and delivery across ${state.stateName}.`,
            path,
          }),
          serviceSchema({
            name: `Propane delivery in ${state.stateName}`,
            description: `Residential and commercial propane delivery, refill and tank exchange throughout ${state.stateName}.`,
            url: `https://florigas.us${path}`,
            serviceType: "Propane delivery",
          }),
          {
            "@type": "ItemList",
            name: `FloriGas propane cities in ${state.stateName}`,
            numberOfItems: state.cities.length,
            itemListElement: state.cities.map((city, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: `Propane in ${city.cityName}, ${city.state}`,
              url: `https://florigas.us/propane/${city.stateSlug}/${city.citySlug}`,
            })),
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Propane Locations", path: "/propane" },
            { name: state.stateName, path },
          ]),
        ])}
      />

      <Navigation />

      <main>
        <div className="loc-container">
          <nav className="loc-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/propane">Propane Locations</Link>
              </li>
              <li aria-current="page">{state.stateName}</li>
            </ol>
          </nav>
        </div>

        <section className="loc-hero">
          <div className="loc-container">
            <h1>Propane in {state.stateName}</h1>
            <p className="loc-lede">
              FloriGas operates {state.stationCount.toLocaleString("en-US")}{" "}
              propane refill and tank exchange locations across{" "}
              {state.cities.length} {state.stateName} cities, and delivers bulk
              propane to homes and businesses statewide for heating, cooking,
              hot water, generators and commercial operations.
            </p>
            <div className="loc-cta-row">
              <a className="loc-btn loc-btn-primary" href={`tel:${CONTACT.tollFree}`}>
                Call {CONTACT.tollFree.replace("+1-", "")}
              </a>
              <Link className="loc-btn loc-btn-secondary" href="/find-location">
                Search by ZIP code
              </Link>
            </div>
          </div>
        </section>

        <section className="loc-section">
          <div className="loc-container">
            <h2>Largest {state.stateName} propane markets</h2>
            <ul className="loc-link-grid">
              {topCities.map((city) => (
                <li key={city.citySlug}>
                  <Link href={`/propane/${city.stateSlug}/${city.citySlug}`}>
                    Propane in {city.cityName}{" "}
                    <span className="loc-link-count">
                      ({city.stations.length})
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="loc-section">
          <div className="loc-container">
            <h2>All {state.stateName} cities with FloriGas propane</h2>
            {[...alphabet.entries()].map(([letter, group]) => (
              <div key={letter}>
                <h3 className="loc-alpha-heading">{letter}</h3>
                <ul className="loc-link-grid">
                  {group.map((city) => (
                    <li key={city.citySlug}>
                      <Link href={`/propane/${city.stateSlug}/${city.citySlug}`}>
                        {city.cityName}{" "}
                        <span className="loc-link-count">
                          ({city.stations.length})
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
