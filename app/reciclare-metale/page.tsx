import { Metadata } from "next"
import { ServicePageTemplate } from "@/components/service-page-template"

export const metadata: Metadata = {
  title: "Reciclare Metale - Toate Tipurile, Un Singur Centru | INTER OLIDEI",
  description: "Reciclăm toate tipurile de metale: fier, oțel, fontă, cupru, alamă, bronz, aluminiu, plumb, zinc, nichel, inox. Transport gratuit.",
}

export default function ReciclareMetalePage() {
  return (
    <ServicePageTemplate
      title="Reciclare Metale"
      tagline="Toate Tipurile, Un Singur Centru"
      serviceName="Reciclare Metale"
      intro="Printre deșeurile pe care noi le colectăm și le reciclăm se regăsesc toate tipurile de metale. Reciclarea este cea mai bună modalitate prin care putem contribui la protejarea mediului și la sustenabilitatea acestuia, iar noi te ajutăm să o faci și să fii plătit corect."
      materials={[
        "Fier",
        "Oțel",
        "Fontă",
        "Cupru",
        "Alamă",
        "Bronz",
        "Aluminiu",
        "Plumb",
        "Zinc",
        "Nichel",
        "Inox",
      ]}
    />
  )
}
