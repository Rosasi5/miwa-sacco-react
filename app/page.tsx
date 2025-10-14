"use client"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { ObjectivesSection } from "@/components/objectives-section"
import { ValuesSection } from "@/components/values-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { ScrollToTop } from "@/components/scroll-to-top"
import { MembershipSection } from "@/components/membership-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <ObjectivesSection />
      <ValuesSection />
      <MembershipSection />
      <AboutSection />
      <ContactSection />
      <ScrollToTop />
    </main>
  )
}
