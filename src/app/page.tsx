import HomePage from "@/components/ClientHomePage"
import type { Metadata, Viewport } from "next"
import JsonLd from "@/components/JsonLd"
import { generalFaqs } from "@/data/faqs"
import {
  breadcrumbSchema,
  faqSchema,
  graph,
  serviceSchema,
  webPageSchema,
} from "@/lib/schema"

export function generateViewport(): Viewport {
  return {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  }
}

export default async function Page() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            name: "FloriGas | Premium Propane Service That Puts Your Convenience First",
            description:
              "FloriGas is a full-service propane supplier delivering residential and commercial propane across Florida, Georgia, Texas and South Carolina.",
            path: "/",
          }),
          serviceSchema({
            name: "Propane delivery and supply",
            description:
              "Full-service propane supply for homes and businesses, including tank installation, scheduled delivery, emergency refills, safety inspections, propane refill and propane tank exchange.",
            url: "https://florigas.us/",
            serviceType: "Propane delivery",
            offers: [
              "Residential propane delivery",
              "Commercial propane delivery",
              "Propane tank installation",
              "Propane refill",
              "Propane tank exchange",
              "Propane safety inspection",
            ],
          }),
          faqSchema(generalFaqs),
          breadcrumbSchema([{ name: "Home", path: "/" }]),
        ])}
      />
      <HomePage />
    </>
  )
}
