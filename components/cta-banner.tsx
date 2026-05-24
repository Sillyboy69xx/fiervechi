import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"

export function CTABanner() {
  return (
    <section className="py-16 md:py-24 bg-[#1A1A1A]">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-3xl font-bold uppercase text-white md:text-4xl lg:text-5xl">
            Ai Fier Vechi?{" "}
            <span className="text-[#E85D04]">Noi Venim La Tine.</span>
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-gray-400">
            <span className="flex items-center gap-2 border-l-2 border-[#E85D04] pl-3">
              Plată cash pe loc
            </span>
            <span className="flex items-center gap-2 border-l-2 border-[#E85D04] pl-3">
              Transport gratuit
            </span>
            <span className="flex items-center gap-2 border-l-2 border-[#E85D04] pl-3">
              Cântar autorizat
            </span>
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="bg-[#E85D04] font-heading text-base font-semibold uppercase tracking-wide hover:bg-[#c94e03] h-14 px-8"
            >
              <a href="tel:0727985097" className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Sună Acum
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
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
