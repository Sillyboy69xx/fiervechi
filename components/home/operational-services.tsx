import { Wrench, Flame, PackageOpen, Truck, PackageCheck, Scale } from "lucide-react"

const operations = [
  { icon: Wrench, label: "Dezmembrare" },
  { icon: Flame, label: "Tăiere cu autogen" },
  { icon: PackageOpen, label: "Încărcare" },
  { icon: Truck, label: "Transport" },
  { icon: PackageCheck, label: "Descărcare" },
  { icon: Scale, label: "Cântărire" },
]

export function OperationalServices() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold uppercase text-[#111] md:text-4xl">
            Servicii Operaționale Incluse
          </h2>
          <div className="mt-4 h-1 w-20 bg-[#E85D04] mx-auto" />
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 max-w-5xl mx-auto">
          {operations.map((op, index) => (
            <div
              key={index}
              className="flex flex-col items-center p-6 bg-[#F3F4F6] border-2 border-transparent rounded-sm transition-all hover:border-[#E85D04]"
            >
              <div className="flex h-14 w-14 items-center justify-center bg-[#1A1A1A] text-white rounded-sm">
                <op.icon className="h-7 w-7" />
              </div>
              <span className="mt-4 font-heading text-sm font-semibold uppercase text-center text-[#111]">
                {op.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
