import { Metadata } from "next"
import { ServicePageTemplate } from "@/components/service-page-template"

export const metadata: Metadata = {
  title: "Reciclare Sticlă - Material Reciclabil la Infinit | INTER OLIDEI",
  description: "Colectăm sticlă ciob, sticle goale, borcane și sticlă industrială. Sticla se reciclează la infinit fără să-și piardă din calitate.",
}

export default function ReciclareSticlaPage() {
  return (
    <ServicePageTemplate
      title="Reciclare Sticlă"
      tagline="Materialul Care se Reciclează la Infinit"
      serviceName="Reciclare Sticlă"
      intro="Este esențial să înțelegem cât de benefică este reciclarea sticlei, mai ales că este unul dintre puținele materiale care pot fi reciclate la infinit, fără să-și piardă din calitate. Colectăm sticlă ciob de la firme și persoane fizice."
      materials={[
        "Sticlă ciob",
        "Sticle goale",
        "Borcane",
        "Sticlă industrială",
        "Geamuri",
      ]}
    />
  )
}
