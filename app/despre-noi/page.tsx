import { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { CTABanner } from "@/components/cta-banner"
import { Shield, Clock, Eye, Zap, Phone, MessageSquare, Truck, Scale } from "lucide-react"

export const metadata: Metadata = {
  title: "Despre Noi | INTER OLIDEI - Colectare Fier Vechi Malu Spart",
  description: "Aflați despre SC INTER OLIDEI - firmă autorizată în colectarea fierului vechi și aliajelor neferoase. Misiunea, valorile și modul nostru de lucru.",
}

const values = [
  {
    icon: Shield,
    title: "Seriozitate",
    description: "Tratăm fiecare solicitare cu maximă responsabilitate.",
  },
  {
    icon: Clock,
    title: "Promptitudine",
    description: "Răspundem rapid și venim când ai nevoie de noi.",
  },
  {
    icon: Eye,
    title: "Transparență",
    description: "Cântar autorizat, prețuri clare, plată cash.",
  },
  {
    icon: Zap,
    title: "Eficiență",
    description: "Echipamente moderne și echipă experimentată.",
  },
]

const steps = [
  {
    icon: Phone,
    number: "1",
    title: "Ne contactezi",
    description: "Telefonic sau pe WhatsApp",
  },
  {
    icon: MessageSquare,
    number: "2",
    title: "Stabilim detalii",
    description: "Programare și preț orientativ",
  },
  {
    icon: Truck,
    number: "3",
    title: "Venim la tine",
    description: "Cu utilaje specializate, încărcăm și transportăm",
  },
  {
    icon: Scale,
    number: "4",
    title: "Cântărim și plătim",
    description: "Cash pe loc, fără așteptări",
  },
]

export default function DespreNoiPage() {
  return (
    <>
      <PageHero title="Despre INTER OLIDEI" />

      {/* Cine suntem */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading text-3xl font-bold uppercase text-[#111] md:text-4xl">
              Cine Suntem
            </h2>
            <div className="mt-4 h-1 w-20 bg-[#E85D04]" />
            <p className="mt-8 text-lg text-[#4B5563] leading-relaxed">
              Compania INTER OLIDEI are ca obiect principal de activitate furnizarea de servicii 
              integrate privind managementul deșeurilor: <strong>COLECTARE, TRANSPORT, DEPOZITARE, 
              PROCESARE, TRATARE, VALORIFICARE</strong>. Ne-am propus și am reușit să devenim 
              parteneri de încredere pentru toți deținătorii și generatorii de deșeuri care 
              doresc gestionarea acestora în condiții eficiente.
            </p>
          </div>
        </div>
      </section>

      {/* Misiunea noastră */}
      <section className="py-16 md:py-24 bg-[#F3F4F6]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading text-3xl font-bold uppercase text-[#111] md:text-4xl">
              Misiunea Noastră
            </h2>
            <div className="mt-4 h-1 w-20 bg-[#E85D04]" />
            <p className="mt-8 text-lg text-[#4B5563] leading-relaxed">
              Suntem o firmă autorizată în colectarea fierului vechi și a aliajelor neferoase 
              de orice tip. Centrul nostru din Malu Spart funcționează după principii clare: 
              seriozitate, promptitudine și prețuri corecte. Colaborăm cu persoane fizice, 
              firme, șantiere și uzine.
            </p>
          </div>
        </div>
      </section>

      {/* Valorile noastre */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold uppercase text-[#111] md:text-4xl">
              Valorile Noastre
            </h2>
            <div className="mt-4 h-1 w-20 bg-[#E85D04] mx-auto" />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 border-2 border-[#E5E7EB] rounded-sm transition-all hover:border-[#E85D04] hover:shadow-lg"
              >
                <div className="flex h-14 w-14 items-center justify-center bg-[#E85D04] text-white rounded-sm">
                  <value.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 font-heading text-xl font-bold uppercase text-[#111]">
                  {value.title}
                </h3>
                <p className="mt-3 text-[#4B5563]">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cum lucrăm */}
      <section className="py-16 md:py-24 bg-[#1A1A1A]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold uppercase text-white md:text-4xl">
              Cum Lucrăm
            </h2>
            <div className="mt-4 h-1 w-20 bg-[#E85D04] mx-auto" />
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="relative text-center">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-1/2 w-full h-0.5 bg-[#333]" />
                )}
                
                <div className="relative inline-flex h-20 w-20 items-center justify-center bg-[#E85D04] text-white rounded-sm mb-6">
                  <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center bg-white text-[#111] font-heading font-bold text-sm rounded-full">
                    {step.number}
                  </span>
                  <step.icon className="h-8 w-8" />
                </div>
                <h3 className="font-heading text-lg font-bold uppercase text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
