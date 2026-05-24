import { Metadata } from "next"
import { ServicePageTemplate } from "@/components/service-page-template"

export const metadata: Metadata = {
  title: "Reciclare Cupru - Cel Mai Bun Preț pe Kg | INTER OLIDEI",
  description: "Reciclăm cupru: cabluri, fire, țevi și componente electrice. Oferim cele mai competitive prețuri pe piață. Transport gratuit și plată cash.",
}

export default function ReciclareCupruPage() {
  return (
    <ServicePageTemplate
      title="Reciclare Cupru"
      tagline="Cel Mai Bun Preț pe Kg"
      serviceName="Reciclare Cupru"
      intro="Reciclăm cupru folosind materiale colectate din producție ajunse la capătul ciclului de viață: cabluri, fire, aparate electrice, țevi de cupru și componente industriale. Oferim cele mai competitive prețuri pe piață."
      materials={[
        "Cabluri electrice",
        "Fire de cupru",
        "Țevi de cupru",
        "Bobine motoare",
        "Cupru curat (mille-berry)",
        "Cupru cu impurități",
        "Radiatoare cupru-alamă",
      ]}
    />
  )
}
