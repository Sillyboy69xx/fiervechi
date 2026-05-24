import { Metadata } from "next"
import { ServicePageTemplate } from "@/components/service-page-template"

export const metadata: Metadata = {
  title: "Reciclare Hârtie - Resursă Reutilizabilă | INTER OLIDEI",
  description: "Colectăm hârtie și carton de la firme și persoane fizice: carton ondulat, hârtie de birou, ziare, reviste, ambalaje, arhive.",
}

export default function ReciclareHartiePage() {
  return (
    <ServicePageTemplate
      title="Reciclare Hârtie"
      tagline="Resursă Reutilizabilă, Valorificată Corect"
      serviceName="Reciclare Hârtie"
      intro="Deși trăim în era tehnologiei, hârtia este încă des utilizată în aproape toate domeniile și reprezintă o resursă extrem de importantă pentru întreaga planetă. Colectăm hârtie și carton de la firme, depozite și birouri."
      materials={[
        "Carton ondulat",
        "Hârtie de birou",
        "Ziare",
        "Reviste",
        "Ambalaje",
        "Arhive",
        "Maculatură",
      ]}
    />
  )
}
