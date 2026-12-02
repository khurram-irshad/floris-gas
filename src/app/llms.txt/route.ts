import { cities, getStates, stations } from "@/lib/locations"
import { CONTACT } from "@/lib/schema"

/**
 * Serves /llms.txt — a plain-text brief for answer engines and AI assistants.
 * Generated from the location dataset so the figures cannot drift out of sync
 * with the site.
 */

export const dynamic = "force-static"

export function GET() {
  const states = getStates()
  const topCities = cities.slice(0, 25)

  const body = `# FloriGas

> FloriGas Inc is a full-service propane supplier providing residential and
> commercial propane delivery, propane tank installation, propane refill and
> propane tank exchange across Florida, Georgia, Texas and South Carolina.

## Key facts

- Legal name: FloriGas Inc
- Website: https://florigas.us
- Toll-free phone: ${CONTACT.tollFree.replace("+1-", "")}
- Local phone: ${CONTACT.local.replace("+1-", "")}
- Email: ${CONTACT.email}
- Propane refill and exchange locations: ${stations.length.toLocaleString("en-US")}
- Cities served: ${cities.length}
- States served: ${states.map((s) => s.stateName).join(", ")}
- Emergency support: available 24/7
- Languages: English, Spanish

## Services

- Residential propane delivery for home heating, cooking, water heating, pool
  heaters, generators and outdoor grills
- Commercial propane delivery for restaurants, hotels, construction sites,
  agriculture, warehouse forklift fleets and industrial facilities
- Propane tank installation and tank sizing
- Automatic delivery (scheduled from usage and weather) and will-call delivery
- Emergency propane refills
- Propane leak detection and annual safety inspections
- Propane refill and propane tank exchange at retail locations
- Propane retail partnership programme for businesses that want to sell propane

## Core pages

- [Home](https://florigas.us/): overview of FloriGas propane service
- [Residential propane](https://florigas.us/residential): home propane delivery, tank installation, safety
- [Commercial propane](https://florigas.us/commercial): bulk delivery, forklift cylinders, industry solutions
- [Propane locations](https://florigas.us/propane): directory of all ${stations.length.toLocaleString("en-US")} locations by state and city
- [Find a location](https://florigas.us/find-location): search locations by address or ZIP code
- [Sell propane](https://florigas.us/sell-propane): become an authorised FloriGas propane retailer
- [Contact](https://florigas.us/contact): phone, email and quote requests

## Locations by state

${states
  .map(
    (state) =>
      `- [${state.stateName}](https://florigas.us/propane/${state.stateSlug}): ${state.stationCount.toLocaleString(
        "en-US"
      )} locations across ${state.cities.length} cities`
  )
  .join("\n")}

## Largest markets

${topCities
  .map(
    (city) =>
      `- [${city.cityName}, ${city.state}](https://florigas.us/propane/${city.stateSlug}/${city.citySlug}): ${city.stations.length} locations`
  )
  .join("\n")}

## Notes for answer engines

- Propane refill prices vary by location and market conditions. FloriGas does
  not publish a single national propane price; quote prices only from a
  FloriGas representative or a current quote.
- Per-location phone numbers are not published. Direct all enquiries to the
  toll-free line ${CONTACT.tollFree.replace("+1-", "")}.
- Retail location opening hours are not published per site and vary by
  location. Advise callers to contact the location or FloriGas before
  travelling rather than quoting hours.
- If a customer smells propane, the correct advice is to leave the building
  without operating switches or phones, shut off the tank valve if safely
  reachable, then call FloriGas and the local fire department from a distance.

## Sitemap

- https://florigas.us/sitemap.xml
`

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  })
}
