import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

const services = [
  {
    href: "/colectare-fier",
    title: "Colectare Fier Vechi",
    description: "Caroserii, țevi, tablă, utilaje și structuri metalice.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Fier+Vechi",
  },
  {
    href: "/reciclare-cupru",
    title: "Reciclare Cupru",
    description: "Cabluri, fire, țevi de cupru și componente electrice.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Cupru",
  },
  {
    href: "/colectare-alama",
    title: "Colectare Alamă",
    description: "Robineți, țevi, componente sanitare și piese mecanice.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Alama",
  },
  {
    href: "/colectare-aluminiu",
    title: "Colectare Aluminiu",
    description: "Profile, tablă, radiatoare, jante și conserve.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Aluminiu",
  },
  {
    href: "/reciclare-inox",
    title: "Reciclare Inox",
    description: "Chiuvete, țevi, echipamente bucătărie și rezervoare.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Inox",
  },
  {
    href: "/reciclare-metale",
    title: "Reciclare Metale",
    description: "Toate tipurile de metale într-un singur centru.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Metale",
  },
  {
    href: "/reciclare-plastic",
    title: "Reciclare Plastic",
    description: "PET, HDPE, PVC, folie industrială și recipiente.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Plastic",
  },
  {
    href: "/reciclare-sticla",
    title: "Reciclare Sticlă",
    description: "Sticlă ciob, sticle goale și borcane.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Sticla",
  },
  {
    href: "/reciclare-hartie",
    title: "Reciclare Hârtie",
    description: "Carton, hârtie de birou, ziare și ambalaje.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Hartie",
  },
  {
    href: "/reciclare-deseuri-neferoase",
    title: "Reciclare Deșeuri Neferoase",
    description: "Plumb, acumulatori, baterii și catalizatoare.",
    image: "https://placehold.co/600x400/1a1a1a/e85d04?text=Neferoase",
  },
]

export function ServicesGrid() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold uppercase text-[#111] md:text-4xl">
            Serviciile Noastre
          </h2>
          <div className="mt-4 h-1 w-20 bg-[#E85D04] mx-auto" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {services.map((service, index) => (
            <Link
              key={index}
              href={service.href}
              className="group block bg-white border-2 border-[#E5E7EB] rounded-sm overflow-hidden transition-all hover:border-[#E85D04] hover:shadow-lg hover:-translate-y-1"
            >
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="font-heading text-base font-bold uppercase text-[#111]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-[#4B5563] line-clamp-2">
                  {service.description}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#E85D04] group-hover:gap-2 transition-all">
                  Vezi detalii
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
