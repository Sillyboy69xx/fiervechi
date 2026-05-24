import { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Phone, AlertCircle } from "lucide-react"

export const metadata: Metadata = {
  title: "Prețuri Colectare Fier Vechi și Metale | INTER OLIDEI",
  description: "Prețuri actualizate pentru colectare fier vechi, cupru, alamă, aluminiu, inox și alte metale. Sună pentru cel mai bun preț pe kg.",
}

const prices = [
  { material: "Fier vechi", price: "Solicită ofertă" },
  { material: "Cupru", price: "Solicită ofertă" },
  { material: "Alamă", price: "Solicită ofertă" },
  { material: "Aluminiu", price: "Solicită ofertă" },
  { material: "Inox", price: "Solicită ofertă" },
  { material: "Plumb", price: "Solicită ofertă" },
  { material: "Bronz", price: "Solicită ofertă" },
  { material: "Acumulatori auto", price: "Solicită ofertă" },
  { material: "Motoare electrice", price: "Solicită ofertă" },
  { material: "Caroserii auto", price: "Solicită ofertă" },
]

export default function PreturiPage() {
  return (
    <>
      <PageHero
        title="Prețuri Colectare Fier Vechi și Metale"
        subtitle="Prețurile noastre sunt actualizate săptămânal în funcție de cotația bursei metalelor."
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Intro */}
            <div className="mb-12">
              <p className="text-lg text-[#4B5563] leading-relaxed">
                Pentru un preț exact și o evaluare corectă, sună-ne sau trimite-ne un mesaj 
                pe WhatsApp cu o poză a materialului. Prețurile variază în funcție de calitate, 
                cantitate și cotația zilei.
              </p>
            </div>

            {/* Disclaimer */}
            <div className="mb-8 p-4 bg-[#FEF3C7] border-l-4 border-[#F59E0B] rounded-sm flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-[#F59E0B] shrink-0 mt-0.5" />
              <p className="text-sm text-[#92400E]">
                Prețurile variază în funcție de calitate, cantitate și cotația zilei. 
                Contactează-ne pentru o ofertă personalizată.
              </p>
            </div>

            {/* Price Table */}
            <div className="bg-white border-2 border-[#E5E7EB] rounded-sm overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-[#1A1A1A]">
                    <th className="px-6 py-4 text-left font-heading text-sm font-semibold uppercase tracking-wide text-white">
                      Material
                    </th>
                    <th className="px-6 py-4 text-right font-heading text-sm font-semibold uppercase tracking-wide text-white">
                      Preț orientativ (RON/kg)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB]">
                  {prices.map((item, index) => (
                    <tr
                      key={index}
                      className="hover:bg-[#F3F4F6] transition-colors"
                    >
                      <td className="px-6 py-4 font-medium text-[#111]">
                        {item.material}
                      </td>
                      <td className="px-6 py-4 text-right text-[#E85D04] font-semibold">
                        {item.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* CTA */}
            <div className="mt-12 bg-[#1A1A1A] p-8 rounded-sm text-center">
              <h3 className="font-heading text-2xl font-bold uppercase text-white md:text-3xl">
                Pentru cel mai bun preț, contactează-ne acum!
              </h3>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-[#E85D04] font-heading text-base font-semibold uppercase tracking-wide hover:bg-[#c94e03] h-14 px-8"
                >
                  <a href="tel:0727985097" className="flex items-center gap-2">
                    <Phone className="h-5 w-5" />
                    Sună 0727 985 097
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
        </div>
      </section>
    </>
  )
}
