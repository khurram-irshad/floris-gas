import Link from "next/link"
import type { Metadata } from "next"
import Navigation from "@/components/layout/Navigation"
import Footer from "@/components/layout/Footer"
import JsonLd from "@/components/JsonLd"
import { cities, getStates, stations } from "@/lib/locations"
import {
  breadcrumbSchema,
  CONTACT,
  faqSchema,
  graph,
  serviceSchema,
  webPageSchema,
} from "@/lib/schema"
import "./locations.css"

const states = getStates()
const total = stations.length.toLocaleString("en-US")

export const metadata: Metadata = {
  title: `Propane Locations Near You | ${total} FloriGas Locations | FloriGas`,
  description: `Browse ${total} FloriGas propane refill and tank exchange locations across ${cities.length} cities in Florida, Georgia, Texas and South Carolina, plus residential and commercial propane delivery.`,
  metadataBase: new URL("https://florigas.us"),
  alternates: { canonical: "https://florigas.us/propane" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Propane Locations Near You | FloriGas",
    description: `Browse ${total} FloriGas propane locations across ${cities.length} cities in four states.`,
    url: "https://florigas.us/propane",
    siteName: "FloriGas",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "https://florigas.us/hero-section-background.png",
        width: 1200,
        height: 630,
        alt: "FloriGas propane locations",
      },
    ],
  },
}

const hubFaqs = [
  {
    question: "How many propane locations does FloriGas have?",
    answer: `FloriGas has ${total} propane refill and tank exchange locations across ${cities.length} cities in Florida, Georgia, Texas and South Carolina.`,
  },
  {
    question: "How do I find the nearest FloriGas propane location?",
    answer:
      "Select your state below and then your city to see every FloriGas propane location with its street address and hours, or use the Find a Location page to search directly by address or ZIP code.",
  },
  {
    question: "What is the difference between propane refill and propane exchange?",
    answer:
      "With a refill you keep your own tank and pay for the exact volume of propane dispensed, which is usually cheaper. With an exchange you hand over an empty cylinder and receive a full one immediately, which is faster but priced per cylinder regardless of remaining gas.",
  },
  {
    question: "Does FloriGas deliver propane as well as refill tanks?",
    answer: `Yes. Alongside its ${total} refill and exchange locations, FloriGas delivers bulk propane to residential and commercial customers, including tank installation, automatic delivery scheduling and emergency refills. Call ${CONTACT.tollFree} to arrange delivery.`,
  },
]

export default function PropaneHubPage() {
  const topCities = cities.slice(0, 24)

  return (
    <div className="loc-page">
      <JsonLd
        data={graph([
          webPageSchema({
            name: "Propane Locations Near You | FloriGas",
            description: `Directory of ${total} FloriGas propane locations across four states.`,
            path: "/propane",
          }),
          serviceSchema({
            name: "Propane refill, exchange and delivery",
            description:
              "Propane refill and tank exchange locations plus residential and commercial propane delivery across Florida, Georgia, Texas and South Carolina.",
            url: "https://florigas.us/propane",
            serviceType: "Propane supply",
          }),
          {
            "@type": "ItemList",
            name: "FloriGas propane service states",
            numberOfItems: states.length,
            itemListElement: states.map((state, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: `Propane in ${state.stateName}`,
              url: `https://florigas.us/propane/${state.stateSlug}`,
            })),
          },
          faqSchema(hubFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Propane Locations", path: "/propane" },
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
              <li aria-current="page">Propane Locations</li>
            </ol>
          </nav>
        </div>

        <section className="loc-hero">
          <div className="loc-container">
            <h1>Propane locations near you</h1>
            <p className="loc-lede">
              FloriGas has {total} propane refill and tank exchange locations
              across {cities.length} cities in {states.length} states. Choose a
              state to browse every city served, or search directly by address
              or ZIP code. FloriGas also delivers bulk propane to homes and
              businesses throughout its service area.
            </p>
            <div className="loc-cta-row">
              <Link className="loc-btn loc-btn-primary" href="/find-location">
                Search by ZIP code
              </Link>
              <a className="loc-btn loc-btn-secondary" href={`tel:${CONTACT.tollFree}`}>
                Call {CONTACT.tollFree.replace("+1-", "")}
              </a>
            </div>
          </div>
        </section>

        <section className="loc-section">
          <div className="loc-container">
            <h2>Propane by state</h2>
            <div className="loc-state-grid">
              {states.map((state) => (
                <Link
                  key={state.stateSlug}
                  href={`/propane/${state.stateSlug}`}
                  className="loc-state-card"
                >
                  <h2>{state.stateName}</h2>
                  <span>
                    {state.stationCount.toLocaleString("en-US")} locations &middot;{" "}
                    {state.cities.length} cities
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="loc-section">
          <div className="loc-container">
            <h2>Largest propane markets</h2>
            <ul className="loc-link-grid">
              {topCities.map((city) => (
                <li key={`${city.stateSlug}-${city.citySlug}`}>
                  <Link href={`/propane/${city.stateSlug}/${city.citySlug}`}>
                    Propane in {city.cityName}, {city.state}{" "}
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
            <h2>Common questions about FloriGas propane locations</h2>
            <div className="loc-faq-list">
              {hubFaqs.map((faq) => (
                <details key={faq.question} className="loc-faq-item">
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
