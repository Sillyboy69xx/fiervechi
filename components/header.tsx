"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, Phone, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { href: "/", label: "Acasă" },
  { href: "/despre-noi", label: "Despre Noi" },
  { href: "/servicii", label: "Servicii" },
  { href: "/preturi", label: "Prețuri" },
  { href: "/contact", label: "Contact" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      {/* Utility Bar */}
      <div className="bg-[#1A1A1A] text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm md:justify-between">
            <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
              <a 
                href="tel:0727985097" 
                className="flex items-center gap-1.5 hover:text-[#E85D04] transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>0727 985 097 / 0722 987 475</span>
              </a>
              <span className="hidden items-center gap-1.5 sm:flex">
                <MapPin className="h-3.5 w-3.5" />
                <span>Malu Spart</span>
              </span>
              <span className="hidden items-center gap-1.5 md:flex">
                <Clock className="h-3.5 w-3.5" />
                <span>Luni–Duminică 09:00–20:00</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white border-b-4 border-[#E85D04] shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="flex flex-col">
                <span className="font-heading text-xl font-bold uppercase tracking-tight text-[#111] md:text-2xl">
                  INTER OLIDEI
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#4B5563] md:text-xs">
                  Colectare Fier Vechi
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-heading px-4 py-2 text-sm font-semibold uppercase tracking-wide text-[#111] transition-colors hover:text-[#E85D04]"
                >
                  {link.label}
                </Link>
              ))}
              <Button
                asChild
                className="ml-4 bg-[#E85D04] font-heading text-sm font-semibold uppercase tracking-wide hover:bg-[#c94e03]"
              >
                <a href="tel:0727985097">Sună Acum</a>
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Închide meniul" : "Deschide meniul"}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t bg-white lg:hidden">
            <nav className="container mx-auto px-4 py-4">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-heading py-3 text-base font-semibold uppercase tracking-wide text-[#111] transition-colors hover:text-[#E85D04] border-b border-gray-100"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <Button
                  asChild
                  className="mt-4 w-full bg-[#E85D04] font-heading text-base font-semibold uppercase tracking-wide hover:bg-[#c94e03]"
                >
                  <a href="tel:0727985097">Sună Acum</a>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
