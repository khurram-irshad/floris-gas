import type { FaqEntry } from "@/lib/schema"

/**
 * Single source of truth for FAQ copy, shared by the rendered accordions and
 * the FAQPage JSON-LD so the two can never drift apart. Answers are written to
 * stand alone, because answer engines quote them without surrounding context.
 */

export const generalFaqs: FaqEntry[] = [
  {
    question: "What residential propane services does FloriGas offer?",
    answer:
      "FloriGas provides residential propane tank installation, scheduled propane delivery, emergency refills, leak detection, annual safety inspections, and 24/7 customer support for home heating, cooking, and water heating.",
  },
  {
    question: "How do I get started with FloriGas propane service?",
    answer:
      "Request a free quote through the FloriGas website or call (888) 814-0365. A representative confirms your address, recommends a tank size for your usage, schedules installation, and sets up a delivery schedule.",
  },
  {
    question: "How can I benefit from FloriGas residential propane service?",
    answer:
      "Residential propane from FloriGas supplies heating, cooking, and hot water with a consistent year-round supply, competitive pricing, professional installation, scheduled maintenance, and a safety-first approach to every delivery.",
  },
  {
    question: "What commercial propane services does FloriGas offer?",
    answer:
      "FloriGas supplies commercial customers with bulk propane delivery, forklift cylinder service, construction site supply, restaurant and hospitality propane, agricultural propane, and industrial accounts on flexible delivery schedules.",
  },
  {
    question: "How can I sell propane at my location with FloriGas?",
    answer:
      "Businesses can become authorized FloriGas propane retailers. The partnership includes staff training, marketing support, wholesale pricing, a reliable supply chain, and ongoing business development assistance.",
  },
  {
    question: "How do I contact FloriGas?",
    answer:
      "Call FloriGas toll-free at (888) 814-0365 or locally at (305) 637-9262, email info@florigas.us, or submit the contact form on the FloriGas website. Emergency support is available 24/7.",
  },
  {
    question: "Which areas does FloriGas serve?",
    answer:
      "FloriGas serves propane customers across Florida, Georgia, Texas, and South Carolina, with propane refill and exchange locations in more than 600 cities. Use the Find a Location page to search by city, address, or ZIP code.",
  },
]

export const residentialFaqs: FaqEntry[] = [
  generalFaqs[0],
  generalFaqs[1],
  generalFaqs[2],
  {
    question: "What size propane tank does my home need?",
    answer:
      "Most homes use a 120-gallon tank for cooking and water heating, a 250 to 500-gallon tank for whole-home heating, and a 1,000-gallon tank for large homes or pool heating. FloriGas sizes the tank based on your appliances and expected annual usage.",
  },
  {
    question: "How often will FloriGas deliver propane to my home?",
    answer:
      "FloriGas offers automatic delivery, where delivery timing is calculated from your historical usage and the weather, and will-call delivery, where you request a refill when your tank reaches about 25 percent. Automatic delivery is recommended for heating customers.",
  },
  {
    question: "What should I do if I smell propane?",
    answer:
      "Leave the building immediately without using light switches, phones, or appliances. Shut off the tank's gas supply valve if it is safe to reach, then call FloriGas and your local fire department from a safe distance. Do not return until the system has been inspected.",
  },
  generalFaqs[5],
]

export const commercialFaqs: FaqEntry[] = [
  generalFaqs[3],
  {
    question: "Which industries does FloriGas supply with propane?",
    answer:
      "FloriGas supplies restaurants and hospitality, construction sites, agriculture and poultry operations, warehousing and forklift fleets, hotels and resorts, and manufacturing and industrial facilities.",
  },
  {
    question: "Can FloriGas handle multi-site commercial propane accounts?",
    answer:
      "Yes. FloriGas manages multi-site commercial accounts under consolidated billing with a single point of contact, coordinated delivery schedules across locations, and usage reporting per site.",
  },
  {
    question: "Does FloriGas offer commercial forklift propane cylinder service?",
    answer:
      "Yes. FloriGas provides forklift cylinder exchange and refill for warehouse and distribution operations, including on-site cylinder cages and scheduled swap-outs sized to your fleet.",
  },
  generalFaqs[1],
  generalFaqs[5],
]

export const partnerFaqs: FaqEntry[] = [
  generalFaqs[4],
  {
    question: "What does FloriGas provide to propane retail partners?",
    answer:
      "FloriGas partners receive wholesale propane pricing, cylinder and equipment supply, staff safety training, point-of-sale marketing materials, scheduled restocking, and a dedicated account manager.",
  },
  {
    question: "What type of business can become a FloriGas propane retailer?",
    answer:
      "Convenience stores, gas stations, hardware stores, garden centers, RV parks, campgrounds, and marinas are all suitable FloriGas propane retail locations. The site needs space for a compliant cylinder storage cage or refill station.",
  },
  generalFaqs[5],
]

/** City-page FAQ, generated so each location page answers local intent. */
export function cityFaqs(city: string, state: string, count: number): FaqEntry[] {
  const place = `${city}, ${state}`
  return [
    {
      question: `Where can I get propane in ${place}?`,
      answer: `FloriGas has ${count} propane ${
        count === 1 ? "location" : "locations"
      } in ${place} offering propane refill and propane tank exchange. Each location is listed with its street address on this page, and most are open from 6:00 AM to 10:00 PM.`,
    },
    {
      question: `Does FloriGas deliver propane in ${place}?`,
      answer: `Yes. FloriGas delivers residential and commercial propane in ${place}, including tank installation, scheduled automatic delivery, and emergency refills. Call (888) 814-0365 to set up delivery service in ${city}.`,
    },
    {
      question: `Is propane refill cheaper than tank exchange in ${place}?`,
      answer: `Refilling a propane tank is usually cheaper than exchanging it, because you pay for the exact gas volume and keep your own tank. Exchange is faster and does not require waiting for an attendant. FloriGas offers both at ${
        count === 1 ? "its location" : "its locations"
      } in ${place}.`,
    },
    {
      question: `What do I need to bring to refill a propane tank in ${place}?`,
      answer: `Bring the propane tank itself and check that it is within its certification date, which is 12 years from manufacture for most consumer cylinders. Tanks that are expired, rusted, or damaged cannot be refilled and should be exchanged instead.`,
    },
  ]
}
