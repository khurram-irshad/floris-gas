import rawStations from "@/data/gas-stations-geocoded.json"

/**
 * Normalisation layer over `gas-stations-geocoded.json`.
 *
 * The exported dataset has a handful of problems we must not publish:
 *  - every record carries the same placeholder phone `(407) 555-0000` and the
 *    same placeholder prices, so neither is surfaced on public pages
 *  - seven records have the city/state columns shifted or truncated
 *  - city names arrive in several spellings ("FT MYERS" / "FORT MYERS"), which
 *    would otherwise produce duplicate city pages competing with each other
 *
 * Fixes live here rather than in the JSON so a fresh export can be dropped in
 * without losing them.
 */

export const US_STATES: Record<string, { name: string; slug: string }> = {
  FL: { name: "Florida", slug: "florida" },
  GA: { name: "Georgia", slug: "georgia" },
  TX: { name: "Texas", slug: "texas" },
  SC: { name: "South Carolina", slug: "south-carolina" },
}

/** Records whose city/state columns are shifted or truncated in the export. */
const RECORD_FIXES: Record<number, { city?: string; state?: string; streetAddress?: string }> = {
  706: { state: "FL" },
  1466: { city: "TAMPA", state: "FL", streetAddress: "1000 W WATERS AVE" },
  2263: { city: "SNELLVILLE", state: "GA", streetAddress: "4222 ANNISTOWN ROAD" },
  2619: { state: "FL" },
  2650: { state: "FL" },
  2692: { state: "FL" },
}

/** Records that are operator notes rather than locations. */
const EXCLUDED_IDS = new Set([3528])

export interface Station {
  id: number
  name: string
  streetAddress: string
  city: string
  citySlug: string
  state: string
  stateSlug: string
  stateName: string
  zipCode: string
  lat: number
  lng: number
  hours: string
  services: string[]
}

export interface CityGroup {
  citySlug: string
  cityName: string
  state: string
  stateSlug: string
  stateName: string
  stations: Station[]
  /** Centroid of the city's stations, used to find neighbouring cities. */
  lat: number
  lng: number
  zipCodes: string[]
  services: string[]
}

/**
 * Misspellings in the export that would otherwise each generate their own city
 * page, competing with - and diluting - the correctly spelled one. Keys are
 * already abbreviation-expanded; values must be a correct city name.
 *
 * Only folded where the intent is unambiguous. Genuinely distinct cities that
 * merely look similar (North Lauderdale vs Fort Lauderdale, North Fort Myers
 * vs Fort Myers) are deliberately left alone.
 */
const CITY_ALIASES: Record<string, string> = {
  AUBERNDALE: "AUBURNDALE",
  BARNSVILLE: "BARNESVILLE",
  BELLEGLADE: "BELLE GLADE",
  "BELL GLADES": "BELLE GLADE",
  BRADETON: "BRADENTON",
  BUENAVISTA: "BUENA VISTA",
  CLEARWATERFL: "CLEARWATER",
  COCONUTCREEK: "COCONUT CREEK",
  DECCATUR: "DECATUR",
  DORALVILLE: "DORAVILLE",
  "FORT LAURDERALE": "FORT LAUDERDALE",
  LAUDERDALE: "FORT LAUDERDALE",
  "FORT MEYERS": "FORT MYERS",
  "GRAND PRAIRE": "GRAND PRAIRIE",
  "HALLENDALE BEACH": "HALLANDALE BEACH",
  "HIGHS PRINGS": "HIGH SPRINGS",
  "HILTONHEAD ISLAND": "HILTON HEAD ISLAND",
  "HOLLY HILLS": "HOLLY HILL",
  HOLLYHILL: "HOLLY HILL",
  "HOMES BEACH": "HOLMES BEACH",
  OLLYWOOD: "HOLLYWOOD",
  "ISLA MORADA": "ISLAMORADA",
  JANESBORO: "JONESBORO",
  KISSSIMMEE: "KISSIMMEE",
  MARRIETA: "MARIETTA",
  "MC DONOUGH": "MCDONOUGH",
  MELBERRY: "MULBERRY",
  "MERITT ISLAND": "MERRITT ISLAND",
  "NEW PORT RICJEY": "NEW PORT RICHEY",
  NORCRESS: "NORCROSS",
  "POER SAINT LUCIE": "PORT SAINT LUCIE",
  "RIVIERIA BEACH": "RIVIERA BEACH",
  "SAINT JOHN": "SAINT JOHNS",
  SPRINGHILL: "SPRING HILL",
  "WARNEN ROBINS": "WARNER ROBINS",
  "WARNER ROBBINS": "WARNER ROBINS",
  WINTERHAVEN: "WINTER HAVEN",
  "WINTER GARDENS": "WINTER GARDEN",
  ZEPHYRDILLS: "ZEPHYRHILLS",
  "SAINT CLOUDS": "SAINT CLOUD",
  "NEW PORT RICHIE": "NEW PORT RICHEY",
  MALBERRY: "MULBERRY",
  OPALOCKA: "OPA LOCKA",
  LEXAHATCHEE: "LOXAHATCHEE",
  "ORANG PARK": "ORANGE PARK",
  "PORT WENTWORTA": "PORT WENTWORTH",
  REDGELAND: "RIDGELAND",
  TAVENIER: "TAVERNIER",
}

/** Expand abbreviations before slugging so spelling variants collapse together. */
function canonicalCity(value: string): string {
  const expanded = value
    .toUpperCase()
    .replace(/’/g, "'")
    .replace(/[.,]+$/g, "")
    .replace(/\s*-\s*$/g, "")
    .replace(/\bFT\.?\b/g, "FORT")
    .replace(/\bST\.?\b/g, "SAINT")
    .replace(/\bMT\.?\b/g, "MOUNT")
    // Directional abbreviations, so "N FORT MYERS" and "NORTH FORT MYERS" -
    // and "NO MIAMI BEACH" and "NORTH MIAMI BEACH" - resolve to one page.
    .replace(/\bNO\.?\b/g, "NORTH")
    .replace(/\bSO\.?\b/g, "SOUTH")
    .replace(/\bN\.?\b/g, "NORTH")
    .replace(/\bS\.?\b/g, "SOUTH")
    .replace(/\bE\.?\b/g, "EAST")
    .replace(/\bW\.?\b/g, "WEST")
    .replace(/\s+/g, " ")
    .trim()

  return CITY_ALIASES[expanded] ?? expanded
}

export function slugify(value: string): string {
  return value
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase()
}

/** "FORT MYERS" -> "Fort Myers", keeping directionals and O'Lakes readable. */
export function titleCase(value: string): string {
  return value
    .toLowerCase()
    .split(" ")
    .map((word) =>
      word
        .split("'")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join("'")
    )
    .join(" ")
    .replace(/\(([a-z])/g, (_m, c: string) => `(${c.toUpperCase()}`)
}

function buildStations(): Station[] {
  const out: Station[] = []

  for (const record of rawStations as Array<Record<string, unknown>>) {
    const id = Number(record.id)
    if (EXCLUDED_IDS.has(id)) continue

    const fix = RECORD_FIXES[id] ?? {}
    const state = String(fix.state ?? record.state ?? "").toUpperCase().trim()
    if (!US_STATES[state]) continue

    const rawCity = String(fix.city ?? record.city ?? "").trim()
    if (!rawCity) continue

    const cityName = canonicalCity(rawCity)
    const lat = Number(record.lat)
    const lng = Number(record.lng)
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue

    const services = Array.isArray(record.services)
      ? (record.services as unknown[]).map(String)
      : []

    out.push({
      id,
      name: titleCase(String(record.name ?? "").trim()),
      streetAddress: titleCase(
        String(fix.streetAddress ?? record.streetAddress ?? "").trim()
      ),
      city: cityName,
      citySlug: slugify(cityName),
      state,
      stateSlug: US_STATES[state].slug,
      stateName: US_STATES[state].name,
      zipCode: String(record.zipCode ?? "").trim(),
      lat,
      lng,
      hours: String(record.hours ?? "").trim(),
      services,
    })
  }

  return out
}

export const stations: Station[] = buildStations()

function buildCities(): CityGroup[] {
  const groups = new Map<string, Station[]>()

  for (const station of stations) {
    const key = `${station.stateSlug}/${station.citySlug}`
    const bucket = groups.get(key)
    if (bucket) bucket.push(station)
    else groups.set(key, [station])
  }

  const cities: CityGroup[] = []

  for (const bucket of groups.values()) {
    const first = bucket[0]
    const zipCodes = [...new Set(bucket.map((s) => s.zipCode).filter(Boolean))].sort()
    const services = [...new Set(bucket.flatMap((s) => s.services))].sort()

    cities.push({
      citySlug: first.citySlug,
      cityName: titleCase(first.city),
      state: first.state,
      stateSlug: first.stateSlug,
      stateName: first.stateName,
      stations: bucket.sort((a, b) => a.name.localeCompare(b.name)),
      lat: bucket.reduce((sum, s) => sum + s.lat, 0) / bucket.length,
      lng: bucket.reduce((sum, s) => sum + s.lng, 0) / bucket.length,
      zipCodes,
      services,
    })
  }

  return cities.sort(
    (a, b) =>
      b.stations.length - a.stations.length || a.cityName.localeCompare(b.cityName)
  )
}

export const cities: CityGroup[] = buildCities()

export function getCity(stateSlug: string, citySlug: string): CityGroup | undefined {
  return cities.find((c) => c.stateSlug === stateSlug && c.citySlug === citySlug)
}

export interface StateGroup {
  stateSlug: string
  stateName: string
  state: string
  cities: CityGroup[]
  stationCount: number
}

export function getStates(): StateGroup[] {
  const codes = [...new Set(cities.map((c) => c.state))]

  return codes
    .map((code) => {
      const inState = cities.filter((c) => c.state === code)
      return {
        stateSlug: US_STATES[code].slug,
        stateName: US_STATES[code].name,
        state: code,
        cities: [...inState].sort((a, b) => a.cityName.localeCompare(b.cityName)),
        stationCount: inState.reduce((sum, c) => sum + c.stations.length, 0),
      }
    })
    .sort((a, b) => b.stationCount - a.stationCount)
}

export function getState(stateSlug: string): StateGroup | undefined {
  return getStates().find((s) => s.stateSlug === stateSlug)
}

/** Great-circle distance in miles. */
function distanceMiles(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number }
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 3958.8 * 2 * Math.asin(Math.min(1, Math.sqrt(h)))
}

/**
 * The stations closest to the city centroid, capped so that dense markets such
 * as Miami (400 locations) do not render a multi-megabyte page. The cap is
 * applied to the rendered list and the JSON-LD alike so the two always agree.
 */
export function centralStations(city: CityGroup, limit: number): Station[] {
  if (city.stations.length <= limit) return city.stations
  return [...city.stations]
    .sort((a, b) => distanceMiles(city, a) - distanceMiles(city, b))
    .slice(0, limit)
}

/** Nearest other cities, for internal linking between location pages. */
export function getNearbyCities(
  city: CityGroup,
  limit = 8
): Array<CityGroup & { distance: number }> {
  return cities
    .filter((c) => !(c.citySlug === city.citySlug && c.stateSlug === city.stateSlug))
    .map((c) => ({ ...c, distance: distanceMiles(city, c) }))
    .filter((c) => c.distance <= 60)
    .sort((a, b) => a.distance - b.distance)
    .slice(0, limit)
}
