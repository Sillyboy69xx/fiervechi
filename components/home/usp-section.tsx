import { Truck, Shield, Coins } from "lucide-react"

const usps = [
  {
    icon: Truck,
    title: "Transport Gratuit",
    description: "Venim la domiciliu în orice zonă, indiferent de cantitate.",
  },
  {
    icon: Shield,
    title: "Firmă Autorizată",
    description: "Acte în regulă, plată cash pe loc, fără bătăi de cap.",
  },
  {
    icon: Coins,
    title: "Cele Mai Bune Prețuri",
    description: "Oferim cele mai avantajoase prețuri pe kg pentru orice tip de deșeu metalic.",
  },
]

export function USPSection() {
  return (
    <section className="py-16 md:py-24 bg-[#F3F4F6]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold uppercase text-[#111] md:text-4xl">
            De Ce Să Ne Alegi
          </h2>
          <div className="mt-4 h-1 w-20 bg-[#E85D04] mx-auto" />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {usps.map((usp, index) => (
            <div
              key={index}
              className="bg-white p-8 border-2 border-[#E5E7EB] rounded-sm transition-all hover:border-[#E85D04] hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex h-16 w-16 items-center justify-center bg-[#E85D04] text-white rounded-sm">
                <usp.icon className="h-8 w-8" />
              </div>
              <h3 className="mt-6 font-heading text-xl font-bold uppercase text-[#111]">
                {usp.title}
              </h3>
              <p className="mt-3 text-[#4B5563] leading-relaxed">
                {usp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
