const materials = [
  "Mașini",
  "Calorifere",
  "Utilaje",
  "Inox",
  "Cupru",
  "Aluminiu",
  "Baterii",
  "Alamă",
  "Plumb",
  "Oțel rapid",
  "Motoare electrice",
  "Cabluri electrice",
  "Caroserii auto",
  "Hale industriale",
  "Tablă",
  "Țeavă",
  "Șină cale ferată",
  "Centrale termice",
  "Șpan",
  "Transformatoare",
]

export function CollectionList() {
  return (
    <section className="py-16 md:py-24 bg-[#1A1A1A]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold uppercase text-white md:text-4xl">
            Ce Colectăm
          </h2>
          <div className="mt-4 h-1 w-20 bg-[#E85D04] mx-auto" />
        </div>

        <div className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
          {materials.map((material, index) => (
            <span
              key={index}
              className="inline-block px-4 py-2 bg-[#222] text-white text-sm font-medium border border-[#333] rounded-sm hover:border-[#E85D04] hover:bg-[#E85D04]/10 transition-colors"
            >
              {material}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
