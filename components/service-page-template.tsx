import { PageHero } from "@/components/page-hero"
import { CTABanner } from "@/components/cta-banner"
import { Button } from "@/components/ui/button"
import { Check, Phone, Truck, Scale, Banknote } from "lucide-react"

interface ServicePageTemplateProps {
  title: string
  tagline: string
  intro: string
  materials: string[]
  serviceName: string
}

const benefits = [
  {
    icon: Truck,
    title: "Transport Gratuit",
    description: "Venim oriunde, indiferent de cantitate",
  },
  {
    icon: Scale,
    title: "Tăiere la Fața Locului",
    description: "Echipamente profesionale pentru orice situație",
  },
  {
    icon: Banknote,
    title: "Plată Cash Imediată",
    description: "Fără așteptări, primești banii pe loc",
  },
]

const steps = [
  { number: "1", title: "Contactează-ne", description: "Sună sau trimite mesaj pe WhatsApp" },
  { number: "2", title: "Evaluare", description: "Stabilim cantitatea și prețul orientativ" },
  { number: "3", title: "Colectare", description: "Venim cu utilaje, încărcăm și transportăm" },
]

export function ServicePageTemplate({
  title,
  tagline,
  intro,
  materials,
  serviceName,
}: ServicePageTemplateProps) {
  return (
    <>
      <PageHero
        title={title}
        subtitle={tagline}
        breadcrumbs={[
          { label: "Acasă", href: "/" },
          { label: "Servicii", href: "/servicii" },
          { label: serviceName, href: "#" },
        ]}
      />

      {/* Intro + CTAs */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-[#4B5563] leading-relaxed">{intro}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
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
                className="border-2 border-[#1A1A1A] font-heading text-base font-semibold uppercase tracking-wide hover:bg-[#1A1A1A] hover:text-white h-14 px-8"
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

      {/* Ce colectăm */}
      <section className="py-16 md:py-24 bg-[#F3F4F6]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading text-3xl font-bold uppercase text-[#111] md:text-4xl">
              Ce Colectăm
            </h2>
            <div className="mt-4 h-1 w-20 bg-[#E85D04]" />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {materials.map((material, index) => (
                <li
                  key={index}
                  className="flex items-center gap-3 bg-white p-4 border-l-4 border-[#E85D04] rounded-sm"
                >
                  <Check className="h-5 w-5 text-[#E85D04] shrink-0" />
                  <span className="text-[#111] font-medium">{material}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Cum funcționează */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold uppercase text-[#111] md:text-4xl">
              Cum Funcționează
            </h2>
            <div className="mt-4 h-1 w-20 bg-[#E85D04] mx-auto" />
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-4xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center bg-[#E85D04] text-white font-heading text-2xl font-bold rounded-sm">
                  {step.number}
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold uppercase text-[#111]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[#4B5563]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* De ce noi */}
      <section className="py-16 md:py-24 bg-[#1A1A1A]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold uppercase text-white md:text-4xl">
              De Ce Să Alegi INTER OLIDEI
            </h2>
            <div className="mt-4 h-1 w-20 bg-[#E85D04] mx-auto" />
          </div>

          <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="bg-[#222] p-8 border border-[#333] rounded-sm text-center"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center bg-[#E85D04] text-white rounded-sm">
                  <benefit.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-6 font-heading text-lg font-bold uppercase text-white">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-gray-400">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  )
}
