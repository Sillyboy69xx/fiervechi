import { Metadata } from "next"
import { ServicePageTemplate } from "@/components/service-page-template"

export const metadata: Metadata = {
  title: "Reciclare Inox - Oțel Inoxidabil Plătit Corect | INTER OLIDEI",
  description: "Colectăm și reciclăm inox de toate tipurile: 304, 316, magnetic, nemagnetic. Chiuvete, țevi, echipamente bucătărie. Prețuri în funcție de calitate.",
}

export default function ReciclareInoxPage() {
  return (
    <ServicePageTemplate
      title="Reciclare Inox"
      tagline="Oțel Inoxidabil Plătit Corect"
      serviceName="Reciclare Inox"
      intro="Inoxul este un tip de oțel inoxidabil — un aliaj de fier cu crom și nichel ce previne rugina și coroziunea. Colectăm și reciclăm inox de toate tipurile, oferind prețuri în funcție de calitate (304, 316, magnetic, nemagnetic)."
      materials={[
        "Chiuvete inox",
        "Țevi inox",
        "Tablă inox",
        "Echipamente bucătărie",
        "Componente industriale",
        "Rezervoare",
      ]}
    />
  )
}
