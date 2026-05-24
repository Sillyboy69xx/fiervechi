import { Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Echipă serioasă, au venit rapid și au tăiat toate fiarele vechi din curte. Plata pe loc, fără probleme. Recomand!",
    author: "Andrei M.",
    location: "Giurgiu",
  },
  {
    quote: "Am avut o caroserie de mașină de care nu știam cum să scap. M-au sunat, au venit cu macaraua și totul s-a rezolvat într-o oră. Prețuri corecte.",
    author: "Marius D.",
    location: "București",
  },
  {
    quote: "Profesionalism la nivel înalt. Am colaborat pentru dezmembrarea unei hale industriale și au fost extrem de prompți și eficienți. Bravo!",
    author: "Cristian P.",
    location: "Bolintin",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-[#F3F4F6]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl font-bold uppercase text-[#111] md:text-4xl">
            Ce Spun Clienții
          </h2>
          <div className="mt-4 h-1 w-20 bg-[#E85D04] mx-auto" />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 border-2 border-[#E5E7EB] rounded-sm relative"
            >
              <Quote className="absolute top-4 right-4 h-8 w-8 text-[#E85D04]/20" />
              <p className="text-[#4B5563] leading-relaxed italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-6 pt-4 border-t border-[#E5E7EB]">
                <p className="font-heading font-semibold text-[#111]">
                  {testimonial.author}
                </p>
                <p className="text-sm text-[#6B7280]">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
