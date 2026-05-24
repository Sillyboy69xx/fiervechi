import { Metadata } from "next"
import { ServicePageTemplate } from "@/components/service-page-template"

export const metadata: Metadata = {
  title: "Reciclare Plastic - Pentru un Mediu Mai Curat | INTER OLIDEI",
  description: "Colectăm și reciclăm deșeuri din plastic: PET, HDPE, PVC, folie industrială, recipiente. Contribuim la protejarea mediului.",
}

export default function ReciclarePlasticPage() {
  return (
    <ServicePageTemplate
      title="Reciclare Plastic"
      tagline="Pentru un Mediu Mai Curat"
      serviceName="Reciclare Plastic"
      intro="Printre deșeurile pe care noi le colectăm și reciclăm se numără și deșeurile din plastic. Contribuim activ la protejarea resurselor și a mediului înconjurător prin colectarea și prelucrarea plasticului industrial și menajer."
      materials={[
        "PET",
        "HDPE",
        "PVC",
        "Folie industrială",
        "Recipiente",
        "Plastic tehnic",
        "Saci industriali",
      ]}
    />
  )
}
