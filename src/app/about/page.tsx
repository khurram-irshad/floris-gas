import Navigation from "@/components/layout/Navigation"
import Footer from "@/components/layout/Footer"
import AboutHeroSection from "@/components/sections/AboutHeroSection"
import CaseStudiesStatsSection from "@/components/sections/CaseStudiesStatsSection"
import AboutContentSection from "@/components/sections/AboutContentSection"
import OurSuccessStorySection from "@/components/sections/OurSuccessStorySection"
import WhatDriveUsSection from "@/components/sections/WhatDriveUsSection"
import TestimonialsSection from "@/components/sections/TestimonialsSection"
import OurVisionSection from "@/components/sections/OurVisionSection"
import OurValuesSection from "@/components/sections/OurValuesSection"
import MeetOurLeadershipSection from "@/components/sections/MeetOurLeadershipSection"
import CallToActionSection from "@/components/sections/CallToActionSection"

import { notFound } from "next/navigation"

// NOTE: This page is temporarily disabled but code is preserved for future use.
// It returns a real 404 rather than an empty 200 page, so crawlers and answer
// engines do not index a blank URL as valid content.
export default function AboutPage() {
  // Disabled: serve a 404 instead of a blank page.
  notFound()

  /* COMMENTED OUT - Can be uncommented in the future if needed
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <AboutHeroSection />
        <CaseStudiesStatsSection />
        <AboutContentSection />
        <OurSuccessStorySection />
        <WhatDriveUsSection />
        <OurVisionSection />
        <OurValuesSection />
        <MeetOurLeadershipSection/>
        <TestimonialsSection />
        <CallToActionSection/>
      </main>
      <Footer />
    </div>
  );
  */
}
