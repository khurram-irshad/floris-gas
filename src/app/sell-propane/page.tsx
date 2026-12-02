import SellPropanePage from "@/components/ClientSellPropanePage";
import type { Metadata, Viewport } from "next";
import JsonLd from "@/components/JsonLd";
import { partnerFaqs } from "@/data/faqs";
import {
  breadcrumbSchema,
  faqSchema,
  graph,
  serviceSchema,
  webPageSchema,
} from "@/lib/schema";

export function generateViewport(): Viewport {
  return {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  };
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Sell Propane | Partner With FloriGas",
    description:
      "Partner with FloriGas to sell propane and grow your business. We offer reliable supply, operational support, and flexible partnership opportunities for propane distributors and retailers.",

    metadataBase: new URL("https://florigas.us"),

    alternates: {
      canonical: "https://florigas.us/sell-propane",
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      title: "Sell Propane | Partner With FloriGas",
      description:
        "Partner with FloriGas to sell propane and grow your business with reliable supply and trusted operational support.",
      url: "https://florigas.us/sell-propane",
      siteName: "FloriGas",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: "https://florigas.us/hero-section-background.png",
          width: 1200,
          height: 630,
          alt: "FloriGas Propane Partnership Program",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: "Sell Propane | Partner With FloriGas",
      description:
        "Join FloriGas as a propane partner and grow your business with reliable supply and flexible opportunities.",
      images: ["https://florigas.us/hero-section-background.png"],
      site: "@florigas",
      creator: "@florigas",
    },

    other: {
      "X-UA-Compatible": "IE=edge",
    },
  };
}

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph([
          webPageSchema({
            name: "Sell Propane | Partner With FloriGas",
            description:
              "Become an authorized FloriGas propane retailer with wholesale pricing, equipment supply, staff training and marketing support.",
            path: "/sell-propane",
          }),
          serviceSchema({
            name: "Propane retail partnership",
            description:
              "Become an authorized FloriGas propane retailer with wholesale pricing, equipment supply, staff training and marketing support.",
            url: "https://florigas.us/sell-propane",
            serviceType: "Propane wholesale and retail partnership",
            offers: [
              "Wholesale propane pricing",
              "Cylinder and equipment supply",
              "Staff safety training",
              "Point-of-sale marketing support",
              "Scheduled restocking",
              "Dedicated account manager",
            ],
          }),
          faqSchema(partnerFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Sell Propane", path: "/sell-propane" },
          ]),
        ])}
      />
      <SellPropanePage />
    </>
  );
}
