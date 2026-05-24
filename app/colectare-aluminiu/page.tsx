import { Metadata } from "next"
import { ServicePageTemplate } from "@/components/service-page-template"

export const metadata: Metadata = {
  title: "Colectare Aluminiu - Cântar Autorizat, Plată Cash | INTER OLIDEI",
  description: "Colectăm aluminiu în toate formele: profile, tablă, radiatoare, jante. Prețuri corecte, transport gratuit și plată cash pe loc.",
}

export default function ColectareAluminiuPage() {
  return (
    <ServicePageTemplate
      title="Colectare Aluminiu"
      tagline="Cântar Autorizat, Plată Cash"
      serviceName="Colectare Aluminiu"
      intro="Printre deșeurile pe care firma noastră le colectează se numără și aluminiul în toate formele sale: profile, tablă, conserve, piese auto, radiatoare. Oferim prețuri corecte și transport gratuit."
      materials={[
        "Profile aluminiu",
        "Tablă aluminiu",
        "Radiatoare auto",
        "Jante aluminiu",
        "Conserve",
        "Sârmă",
        "Piese industriale",
      ]}
    />
  )
}
