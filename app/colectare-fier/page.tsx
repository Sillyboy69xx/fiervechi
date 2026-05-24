import { Metadata } from "next"
import { ServicePageTemplate } from "@/components/service-page-template"

export const metadata: Metadata = {
  title: "Colectare Fier Vechi - Transport Gratuit | INTER OLIDEI",
  description: "Colectăm fier vechi de la persoane fizice și firme din orice zonă. Transport gratuit, tăiere cu autogen și plată cash pe loc. Sună acum!",
}

export default function ColectareFierPage() {
  return (
    <ServicePageTemplate
      title="Colectare Fier Vechi"
      tagline="Transport Gratuit, Plată Cash Pe Loc"
      serviceName="Colectare Fier Vechi"
      intro="INTER OLIDEI colectează fier vechi de la persoane fizice și firme, din orice zonă. Asigurăm transport, încărcare, tăiere cu autogen și cântărire la fața locului. Plată cash pe loc, indiferent de cantitate."
      materials={[
        "Caroserii auto",
        "Calorifere",
        "Țevi",
        "Tablă",
        "Centrale termice",
        "Hale industriale",
        "Utilaje",
        "Șpan",
        "Șină cale ferată",
        "Structuri metalice",
        "Profile metalice",
        "Fontă",
      ]}
    />
  )
}
