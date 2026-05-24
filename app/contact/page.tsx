import { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { Button } from "@/components/ui/button"
import { Phone, MapPin, Clock, MessageSquare } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact | INTER OLIDEI - Colectare Fier Vechi Malu Spart",
  description: "Contactează-ne pentru colectare fier vechi și metale. Telefon: 0727 985 097, WhatsApp disponibil. Malu Spart, Județul Giurgiu.",
}

const contactInfo = [
  {
    icon: Phone,
    title: "Telefon",
    content: (
      <div className="space-y-2">
        <a
          href="tel:0727985097"
          className="block text-lg font-semibold text-[#111] hover:text-[#E85D04] transition-colors"
        >
          0727 985 097 (Viorel)
        </a>
        <a
          href="tel:0722987475"
          className="block text-lg font-semibold text-[#111] hover:text-[#E85D04] transition-colors"
        >
          0722 987 475
        </a>
      </div>
    ),
  },
  {
    icon: MessageSquare,
    title: "WhatsApp",
    content: (
      <a
        href="https://wa.me/40727985097"
        target="_blank"
        rel="noopener noreferrer"
        className="text-lg font-semibold text-[#25D366] hover:text-[#1da851] transition-colors"
      >
        0727 985 097
      </a>
    ),
  },
  {
    icon: MapPin,
    title: "Adresă",
    content: (
      <div className="text-[#4B5563]">
        <p className="font-semibold text-[#111]">Malu Spart, Județul Giurgiu</p>
        <p className="mt-1">SC Inter Olidei</p>
        <p>Centru de Colectare Fier Vechi</p>
      </div>
    ),
  },
  {
    icon: Clock,
    title: "Program",
    content: (
      <div className="text-[#4B5563]">
        <p className="font-semibold text-[#111]">Luni – Duminică</p>
        <p className="text-2xl font-bold text-[#E85D04]">09:00 – 20:00</p>
        <p className="mt-1 text-sm">Program extins, inclusiv în weekend</p>
      </div>
    ),
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contactează-ne" />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Contact Info */}
            <div>
              <h2 className="font-heading text-2xl font-bold uppercase text-[#111] md:text-3xl">
                Informații de Contact
              </h2>
              <div className="mt-4 h-1 w-20 bg-[#E85D04]" />

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="bg-[#F3F4F6] p-6 border-l-4 border-[#E85D04] rounded-sm"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center bg-[#1A1A1A] text-white rounded-sm">
                        <info.icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-heading text-lg font-semibold uppercase text-[#111]">
                        {info.title}
                      </h3>
                    </div>
                    {info.content}
                  </div>
                ))}
              </div>
            </div>

            {/* Map */}
            <div>
              <h2 className="font-heading text-2xl font-bold uppercase text-[#111] md:text-3xl">
                Locația Noastră
              </h2>
              <div className="mt-4 h-1 w-20 bg-[#E85D04]" />

              <div className="mt-8 bg-[#F3F4F6] rounded-sm overflow-hidden border-2 border-[#E5E7EB]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11321.17893456!2d26.0!3d44.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1f9!2sMalu%20Spart!5e0!3m2!1sro!2sro!4v1"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Locația Inter Olidei - Malu Spart"
                  className="grayscale hover:grayscale-0 transition-all"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Big CTA */}
      <section className="py-16 md:py-24 bg-[#1A1A1A]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-3xl font-bold uppercase text-white md:text-4xl">
              Hai să discutăm despre ce ai de valorificat
            </h2>
            <p className="mt-4 text-gray-400">
              Sună-ne acum sau trimite un mesaj pe WhatsApp pentru o evaluare rapidă
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button
                asChild
                size="lg"
                className="bg-[#E85D04] font-heading text-lg font-semibold uppercase tracking-wide hover:bg-[#c94e03] h-16 px-10"
              >
                <a href="tel:0727985097" className="flex items-center gap-3">
                  <Phone className="h-6 w-6" />
                  Sună Acum
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-[#25D366] font-heading text-lg font-semibold uppercase tracking-wide hover:bg-[#1da851] h-16 px-10"
              >
                <a
                  href="https://wa.me/40727985097"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-6 w-6"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
