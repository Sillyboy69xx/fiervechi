import { Metadata } from "next"
import { ServicePageTemplate } from "@/components/service-page-template"

export const metadata: Metadata = {
  title: "Colectare Alamă - Preț Garantat pe Kg | INTER OLIDEI",
  description: "Colectăm alamă de toate tipurile și oferim cel mai bun preț pe kg! Robineți, țevi, componente sanitare. Transport gratuit, plată cash.",
}

export default function ColectareAlamaPage() {
  return (
    <ServicePageTemplate
      title="Colectare Alamă"
      tagline="Preț Garantat pe Kg"
      serviceName="Colectare Alamă"
      intro="Colectăm alamă de toate tipurile și oferim cel mai bun preț pe kg! Industria de alamă se bazează în mare parte pe reciclare, iar noi suntem un partener serios pentru cei care vor să valorifice acest material valoros."
      materials={[
        "Robineți",
        "Țevi de alamă",
        "Componente sanitare",
        "Tuburi de calorifer",
        "Componente electrice",
        "Cartușe",
        "Piese mecanice din alamă",
      ]}
    />
  )
}
