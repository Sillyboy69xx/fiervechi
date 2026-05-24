import { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { PageHero } from "@/components/page-hero"
import { CTABanner } from "@/components/cta-banner"
import { CollectionList } from "@/components/home/collection-list"
import { OperationalServices } from "@/components/home/operational-services"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Servicii | INTER OLIDEI - Colectare Fier Vechi și Reciclare Metale",
  description: "Servicii complete de colectare, transport și reciclare pentru fier vechi, cupru, alamă, aluminiu, inox și alte metale. Transport gratuit, plată cash pe loc.",
}

const services = [
  {
    href: "/colectare-fier",
    title: "Colectare Fier Vechi",
    description: "Colectăm fier vechi de la persoane fizice și firme. Caroserii, țevi, tablă, utilaje și structuri metalice. Transport gratuit și plată cash pe loc.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Fier+Vechi",
  },
  {
    href: "/reciclare-cupru",
    title: "Reciclare Cupru",
    description: "Reciclăm cupru de toate tipurile: cabluri, fire, țevi de cupru și componente electrice. Oferim cele mai competitive prețuri pe piață.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Cupru",
  },
  {
    href: "/colectare-alama",
    title: "Colectare Alamă",
    description: "Colectăm alamă de toate tipurile: robineți, țevi, componente sanitare și piese mecanice. Cel mai bun preț garantat pe kg.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Alama",
  },
  {
    href: "/colectare-aluminiu",
    title: "Colectare Aluminiu",
    description: "Colectăm aluminiu în toate formele: profile, tablă, radiatoare, jante și conserve. Prețuri corecte și cântar autorizat.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Aluminiu",
  },
  {
    href: "/reciclare-inox",
    title: "Reciclare Inox",
    description: "Colectăm și reciclăm inox de toate tipurile: chiuvete, țevi, echipamente bucătărie și rezervoare. Prețuri în funcție de calitate.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Inox",
  },
  {
    href: "/reciclare-metale",
    title: "Reciclare Metale",
    description: "Reciclăm toate tipurile de metale: fier, oțel, fontă, cupru, alamă, bronz, aluminiu, plumb, zinc, nichel și inox.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Metale",
  },
  {
    href: "/reciclare-plastic",
    title: "Reciclare Plastic",
    description: "Colectăm și reciclăm deșeuri din plastic: PET, HDPE, PVC, folie industrială și recipiente. Contribuim la protejarea mediului.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Plastic",
  },
  {
    href: "/reciclare-sticla",
    title: "Reciclare Sticlă",
    description: "Colectăm sticlă ciob, sticle goale, borcane și sticlă industrială. Sticla se reciclează la infinit fără să-și piardă calitatea.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Sticla",
  },
  {
    href: "/reciclare-hartie",
    title: "Reciclare Hârtie",
    description: "Colectăm hârtie și carton de la firme și persoane fizice: carton ondulat, hârtie de birou, ziare și ambalaje.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Hartie",
  },
  {
    href: "/reciclare-deseuri-neferoase",
    title: "Reciclare Deșeuri Neferoase",
    description: "Colectăm și reciclăm deșeuri neferoase în condiții de siguranță: plumb, acumulatori, baterii, catalizatoare și transformatoare.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Neferoase",
  },
]

export default function ServiciiPage() {
  return (
    <>
      <PageHero 
        title="Serviciile Noastre" 
        subtitle="Oferim servicii complete de colectare, transport și reciclare pentru orice tip de deșeu metalic, feros sau neferos."
      />

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Link
                key={index}
                href={service.href}
                className="group block bg-white border-2 border-[#E5E7EB] rounded-sm overflow-hidden transition-all hover:border-[#E85D04] hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <h3 className="absolute bottom-4 left-4 right-4 font-heading text-xl font-bold uppercase text-white">
                    {service.title}
                  </h3>
                </div>
                <div className="p-6">
                  <p className="text-[#4B5563] leading-relaxed">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#E85D04] group-hover:gap-3 transition-all">
                    Detalii
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CollectionList />
      <OperationalServices />
      <CTABanner />
    </>
  )
}
