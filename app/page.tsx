import { Metadata } from "next"
import { HeroSection } from "@/components/home/hero-section"
import { AboutSection } from "@/components/home/about-section"
import { USPSection } from "@/components/home/usp-section"
import { ServicesGrid } from "@/components/home/services-grid"
import { CollectionList } from "@/components/home/collection-list"
import { OperationalServices } from "@/components/home/operational-services"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { CTABanner } from "@/components/cta-banner"

export const metadata: Metadata = {
  title: "INTER OLIDEI - Centru de Colectare Fier Vechi | Malu Spart",
  description: "SC INTER OLIDEI - Firmă autorizată pentru colectare fier vechi și aliaje neferoase. Transport gratuit, plată cash pe loc. Colectăm cupru, alamă, aluminiu, inox și alte metale în Malu Spart, Giurgiu.",
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <USPSection />
      <ServicesGrid />
      <CollectionList />
      <OperationalServices />
      <TestimonialsSection />
      <CTABanner />
    </>
  )
}
