"use client"

import Navigation from "@/components/layout/Navigation"
import Footer from "@/components/layout/Footer"
import CommercialHeroSection from "@/components/sections/CommercialHeroSection"
import CommercialPropaneSolutions from "@/components/sections/CommercialPropaneSolutions"
import IndustriesWeServe from "@/components/sections/IndustriesWeServe"
import BusinessBenefits from "@/components/sections/BusinessBenefits"
// import ReadyToExperience from '@/components/sections/ReadyToExperience';
// import CaseStudy from '@/components/sections/CaseStudy';
import PropanePartsEquipment from "@/components/sections/PropanePartsEquipment"
import PowerYourBusinessCTA from "@/components/sections/PowerYourBusinessCTA"
import ResidentialFAQSection from "@/components/sections/ResidentialFAQSection"
import { commercialFaqs } from "@/data/faqs"
import TestimonialsSection from "@/components/sections/TestimonialsSection"
import CallToActionSection from "@/components/sections/CallToActionSection"

export default function CommercialPage() {
  return (
    <>
      <Navigation />
      <main>
        <CommercialHeroSection />
        <CommercialPropaneSolutions />
        <IndustriesWeServe />
        <BusinessBenefits />
        {/* <ReadyToExperience /> */}
        {/* <CaseStudy /> */}
        <PropanePartsEquipment />
        <ResidentialFAQSection
          faqs={commercialFaqs}
          description="Find answers to the most common questions about FloriGas commercial propane supply, including industries served, delivery schedules, and multi-site accounts."
        />
        <PowerYourBusinessCTA />
        <TestimonialsSection />
        <CallToActionSection />
      </main>
      <Footer />
    </>
  )
}
