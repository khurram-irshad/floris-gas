import Navigation from "@/components/layout/Navigation"
import Footer from "@/components/layout/Footer"
import CaseStudiesHeroSection from "../../components/sections/CaseStudiesHeroSection"
import CaseStudiesStatsSection from "@/components/sections/CaseStudiesStatsSection"
import ThreeDecadesSection from "@/components/sections/ThreeDecadesSection"
import OceanviewCaseStudy from "@/components/sections/OceanviewCaseStudy"
import SuccessStoriesGrid from "@/components/sections/SuccessStoriesGrid"
import TestimonialsSection from "@/components/sections/TestimonialsSection"
import CallToActionSection from "@/components/sections/CallToActionSection"
import ResidentialFAQSection from "@/components/sections/ResidentialFAQSection"
import NextSuccessStoryCTA from "@/components/sections/NextSuccessStoryCTA"

import { notFound } from "next/navigation"

// NOTE: This page is temporarily disabled but code is preserved for future use.
// It returns a real 404 rather than an empty 200 page, so crawlers and answer
// engines do not index a blank URL as valid content.
export default function CaseStudiesPage() {
  // Disabled: serve a 404 instead of a blank page.
  notFound()

  /* COMMENTED OUT - Can be uncommented in the future if needed
  return (
    <>
      <Navigation />
      <main>
        <CaseStudiesHeroSection />
        <CaseStudiesStatsSection />
        <ThreeDecadesSection />
        <OceanviewCaseStudy />
        <SuccessStoriesGrid />
        <ResidentialFAQSection/>
        <NextSuccessStoryCTA />
        <TestimonialsSection />
        <CallToActionSection />
      </main>
      <Footer />
    </>
  );
  */
}
