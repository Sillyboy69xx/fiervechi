import Link from "next/link"
import { Phone, MapPin, Clock, Mail } from "lucide-react"

const serviceLinks = [
  { href: "/colectare-fier", label: "Colectare Fier Vechi" },
  { href: "/reciclare-cupru", label: "Reciclare Cupru" },
  { href: "/colectare-alama", label: "Colectare Alamă" },
  { href: "/colectare-aluminiu", label: "Colectare Aluminiu" },
  { href: "/reciclare-inox", label: "Reciclare Inox" },
  { href: "/reciclare-metale", label: "Reciclare Metale" },
]

export function Footer() {
  return (
    <footer className="bg-[#111] text-white">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-block">
              <span className="font-heading text-2xl font-bold uppercase tracking-tight">
                INTER OLIDEI
              </span>
            </Link>
            <p className="mt-4 text-sm text-gray-400 leading-relaxed">
              Firmă autorizată pentru colectarea fierului vechi și a aliajelor neferoase. 
              Oferim cele mai bune prețuri și servicii complete de colectare, transport și reciclare.
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="font-heading text-lg font-semibold uppercase tracking-wide mb-4">
              Servicii
            </h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#E85D04] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-heading text-lg font-semibold uppercase tracking-wide mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:0727985097"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#E85D04] transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>0727 985 097 (Viorel)</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:0722987475"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#E85D04] transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>0722 987 475</span>
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
                <span>Malu Spart, Județul Giurgiu</span>
              </li>
              <li>
                <a
                  href="https://wa.me/40727985097"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#25D366] transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  <span>WhatsApp: 0727 985 097</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Program Column */}
          <div>
            <h3 className="font-heading text-lg font-semibold uppercase tracking-wide mb-4">
              Program
            </h3>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Clock className="h-4 w-4 shrink-0" />
                <span>Luni – Duminică</span>
              </li>
              <li className="text-sm text-white font-semibold pl-6">
                09:00 – 20:00
              </li>
              <li className="text-xs text-gray-500 pl-6 mt-2">
                Program extins, inclusiv în weekend
              </li>
            </ul>
            <div className="mt-6 p-4 bg-[#1A1A1A] rounded-sm border-l-4 border-[#E85D04]">
              <p className="text-xs text-gray-400">
                Transport gratuit în toată zona!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-4">
          <p className="text-center text-xs text-gray-500">
            © 2025 SC Inter Olidei · Toate drepturile rezervate
          </p>
        </div>
      </div>
    </footer>
  )
}
