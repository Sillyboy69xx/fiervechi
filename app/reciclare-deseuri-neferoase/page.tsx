import { Metadata } from "next"
import { ServicePageTemplate } from "@/components/service-page-template"

export const metadata: Metadata = {
  title: "Reciclare Deșeuri Neferoase - Soluții Sigure | INTER OLIDEI",
  description: "Colectăm și reciclăm deșeuri neferoase în condiții de siguranță: plumb, acumulatori, baterii, catalizatoare, transformatoare.",
}

export default function ReciclareDeseuriNeferoasePage() {
  return (
    <ServicePageTemplate
      title="Reciclare Deșeuri Neferoase"
      tagline="Soluții Sigure pentru Materiale Periculoase"
      serviceName="Reciclare Deșeuri Neferoase"
      intro="Deșeurile neferoase pot fi de mai multe tipuri, însă majoritatea sunt foarte dăunătoare pentru mediu: plumbul, acumulatorii, bateriile. Le colectăm și le reciclăm în condiții de siguranță, conform legislației în vigoare."
      materials={[
        "Plumb",
        "Acumulatori auto",
        "Baterii uzate",
        "Cupru",
        "Alamă",
        "Bronz",
        "Zinc",
        "Nichel",
        "Catalizatoare auto",
        "Transformatoare",
        "Motoare electrice",
      ]}
    />
  )
}
