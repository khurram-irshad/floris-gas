import { notFound } from "next/navigation"
import Link from "next/link"
import type { Metadata } from "next"
import Navigation from "@/components/layout/Navigation"
import Footer from "@/components/layout/Footer"
import JsonLd from "@/components/JsonLd"
import { cityFaqs } from "@/data/faqs"
import { centralStations, cities, getCity, getNearbyCities } from "@/lib/locations"
import {
  breadcrumbSchema,
  cityLocationsSchema,
  CONTACT,
  faqSchema,
  graph,
  serviceSchema,
  webPageSchema,
} from "@/lib/schema"
import "../../locations.css"

interface PageProps {
  params: Promise<{ state: string; city: string }>
}

/** Cap on rendered location cards, to keep dense markets a reasonable weight. */
const DISPLAY_LIMIT = 60

export const dynamicParams = false

export function generateStaticParams() {
  return cities.map((city) => ({ state: city.stateSlug, city: city.citySlug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { state, city: citySlug } = await params
  const city = getCity(state, citySlug)
  if (!city) return {}

  const path = `/propane/${city.stateSlug}/${city.citySlug}`
  const count = city.stations.length
  const title = `Propane in ${city.cityName}, ${city.state} | ${count} Refill & Exchange ${
    count === 1 ? "Location" : "Locations"
  } | FloriGas`
  const description = `Find propane refill and tank exchange in ${city.cityName}, ${city.state}. FloriGas lists ${count} propane ${
    count === 1 ? "location" : "locations"
  } in ${city.cityName}, plus residential and commercial propane delivery. Call ${
    CONTACT.tollFree
  }.`

  return {
    title,
    description,
    metadataBase: new URL("https://florigas.us"),
    alternates: { canonical: `https://florigas.us${path}` },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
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
          alt: `FloriGas propane service in ${city.cityName}, ${city.state}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://florigas.us/hero-section-background.png"],
      site: "@florigas",
    },
  }
}

export default async function CityPage({ params }: PageProps) {
  const { state, city: citySlug } = await params
  const city = getCity(state, citySlug)
  if (!city) notFound()

  const path = `/propane/${city.stateSlug}/${city.citySlug}`
  const count = city.stations.length
  const shown = centralStations(city, DISPLAY_LIMIT)
  const isCapped = shown.length < count
  const nearby = getNearbyCities(city)
  const faqs = cityFaqs(city.cityName, city.state, count)
  const place = `${city.cityName}, ${city.state}`

  return (
    <div className="loc-page">
      <JsonLd
        data={graph([
          webPageSchema({
            name: `Propane in ${place}`,
            description: `FloriGas propane refill, tank exchange and propane delivery in ${place}.`,
            path,
          }),
          cityLocationsSchema(city, path, shown),
          serviceSchema({
            name: `Propane delivery in ${place}`,
            description: `Residential and commercial propane delivery, tank installation and refills serving ${place}.`,
            url: `https://florigas.us${path}`,
            serviceType: "Propane delivery",
            offers: [
              "Residential propane delivery",
              "Commercial propane delivery",
              "Propane refill",
              "Propane tank exchange",
              "Propane tank installation",
            ],
          }),
          faqSchema(faqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Propane Locations", path: "/propane" },
            { name: city.stateName, path: `/propane/${city.stateSlug}` },
            { name: city.cityName, path },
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
              <li>
                <Link href={`/propane/${city.stateSlug}`}>{city.stateName}</Link>
              </li>
              <li aria-current="page">{city.cityName}</li>
            </ol>
          </nav>
        </div>

        <section className="loc-hero">
          <div className="loc-container">
            <h1>
              Propane in {city.cityName}, {city.state}
            </h1>
            <p className="loc-lede">
              FloriGas serves {place} with {count} propane refill and tank
              exchange {count === 1 ? "location" : "locations"}, alongside
              residential and commercial propane delivery. Propane is used
              across {city.cityName} for home heating, cooking, water heating,
              outdoor grills, pool heaters, generators and commercial kitchens.
            </p>
            <div className="loc-meta">
              <span>
                <strong>{count}</strong>{" "}
                {count === 1 ? "location" : "locations"}
              </span>
              {city.zipCodes.length > 0 && (
                <span>
                  <strong>
                    {city.zipCodes.length}{" "}
                    {city.zipCodes.length === 1 ? "ZIP code" : "ZIP codes"}
                  </strong>{" "}
                  served
                </span>
              )}
              <span>
                <strong>Delivery</strong> residential &amp; commercial
              </span>
            </div>
            <div className="loc-cta-row">
              <a className="loc-btn loc-btn-primary" href={`tel:${CONTACT.tollFree}`}>
                Call {CONTACT.tollFree.replace("+1-", "")}
              </a>
              <Link className="loc-btn loc-btn-secondary" href="/contact">
                Request a free quote
              </Link>
            </div>
          </div>
        </section>

        <section className="loc-section">
          <div className="loc-container">
            <h2>
              Propane refill and exchange locations in {city.cityName}
            </h2>
            <p>
              Every location below offers propane refill, where you pay for the
              gas volume actually dispensed into your own tank, and propane tank
              exchange, where you swap an empty cylinder for a full one.
              {isCapped
                ? ` ${city.cityName} has ${count} locations in total; the ${shown.length} closest to the city centre are listed here. Use the location search to find the one nearest a specific address.`
                : ""}
            </p>
            <div className="loc-station-grid">
              {shown.map((station) => (
                <article key={station.id} className="loc-station-card">
                  <h3>{station.name}</h3>
                  <address className="loc-station-address">
                    {station.streetAddress && (
                      <>
                        {station.streetAddress}
                        <br />
                      </>
                    )}
                    {city.cityName}, {station.state} {station.zipCode}
                  </address>
                  {station.hours && (
                    <p className="loc-station-hours">Hours: {station.hours}</p>
                  )}
                  {station.services.length > 0 && (
                    <div className="loc-tags">
                      {station.services.map((service) => (
                        <span key={service} className="loc-tag">
                          {service}
                        </span>
                      ))}
                    </div>
                  )}
                  <a
                    className="loc-directions"
                    href={`https://www.google.com/maps/search/?api=1&query=${station.lat},${station.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get directions &rarr;
                  </a>
                </article>
              ))}
            </div>
            {isCapped && (
              <div className="loc-cta-row">
                <Link className="loc-btn loc-btn-secondary" href="/find-location">
                  Search all {count} {city.cityName} locations by address
                </Link>
              </div>
            )}
          </div>
        </section>

        <section className="loc-section">
          <div className="loc-container">
            <h2>Propane delivery in {city.cityName}</h2>
            <p>
              Beyond refill and exchange, FloriGas delivers bulk propane to
              homes and businesses in {place}. Residential service covers tank
              sizing and installation, automatic or will-call delivery,
              emergency refills, leak detection and annual safety inspections.
              Commercial service covers restaurants, hotels, construction sites,
              agricultural operations, warehouse forklift fleets and
              multi-site accounts under consolidated billing.
            </p>
            <div className="loc-cta-row">
              <Link className="loc-btn loc-btn-secondary" href="/residential">
                Residential propane
              </Link>
              <Link className="loc-btn loc-btn-secondary" href="/commercial">
                Commercial propane
              </Link>
            </div>
          </div>
        </section>

        <section className="loc-section">
          <div className="loc-container">
            <h2>
              Propane questions from {city.cityName} customers
            </h2>
            <div className="loc-faq-list">
              {faqs.map((faq) => (
                <details key={faq.question} className="loc-faq-item">
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {city.zipCodes.length > 0 && (
          <section className="loc-section">
            <div className="loc-container">
              <h2>ZIP codes served in {city.cityName}</h2>
              <p>
                FloriGas propane locations and delivery routes cover the
                following {city.cityName} ZIP codes:{" "}
                {city.zipCodes.join(", ")}.
              </p>
            </div>
          </section>
        )}

        {nearby.length > 0 && (
          <section className="loc-section">
            <div className="loc-container">
              <h2>Propane near {city.cityName}</h2>
              <p>
                Other cities with FloriGas propane locations within 60 miles of{" "}
                {city.cityName}:
              </p>
              <ul className="loc-link-grid">
                {nearby.map((near) => (
                  <li key={`${near.stateSlug}-${near.citySlug}`}>
                    <Link href={`/propane/${near.stateSlug}/${near.citySlug}`}>
                      Propane in {near.cityName}, {near.state}{" "}
                      <span className="loc-link-count">
                        ({Math.round(near.distance)} mi)
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
