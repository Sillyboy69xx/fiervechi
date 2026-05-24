import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://placehold.co/1920x1080/1a1a1a/e85d04?text=Colectare+Fier+Vechi"
          alt="Centru de colectare fier vechi"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-20 md:py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="mb-6 inline-block">
            <span className="bg-[#E85D04] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white">
              Firmă Autorizată
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-heading text-4xl font-bold uppercase leading-tight text-white md:text-5xl lg:text-6xl">
            Centru de Colectare
            <br />
            <span className="text-[#E85D04]">Fier Vechi</span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg text-gray-300 md:text-xl lg:text-2xl">
            Cumpărăm fier vechi — Transport gratuit, plată cash pe loc!
          </p>

          {/* Features */}
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-gray-400">
            <span className="flex items-center gap-2 border-l-2 border-[#E85D04] pl-3">
              Transport Gratuit
            </span>
            <span className="flex items-center gap-2 border-l-2 border-[#E85D04] pl-3">
              Plată Cash
            </span>
            <span className="flex items-center gap-2 border-l-2 border-[#E85D04] pl-3">
              Cântar Autorizat
            </span>
          </div>

          {/* CTAs */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-[#E85D04] font-heading text-base font-semibold uppercase tracking-wide hover:bg-[#c94e03] h-14 px-8"
            >
              <a href="tel:0727985097" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Sună Acum 0727 985 097
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-white bg-transparent font-heading text-base font-semibold uppercase tracking-wide text-white hover:bg-white hover:text-[#111] h-14 px-8"
            >
              <a
                href="https://wa.me/40727985097"
                target="_blank"
                rel="noopener noreferrer"
              >
                Trimite mesaj WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Diagonal Accent */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-white" style={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 0)' }} />
    </section>
  )
}
