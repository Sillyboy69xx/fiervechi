import Image from "next/image"

interface PageHeroProps {
  title: string
  subtitle?: string
  breadcrumbs?: { label: string; href: string }[]
}

export function PageHero({ title, subtitle, breadcrumbs }: PageHeroProps) {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://placehold.co/1920x600/1a1a1a/333333?text=+"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#1A1A1A]/95" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-400">
              {breadcrumbs.map((crumb, index) => (
                <li key={index} className="flex items-center gap-2">
                  {index > 0 && <span className="text-gray-600">/</span>}
                  <a
                    href={crumb.href}
                    className="hover:text-[#E85D04] transition-colors"
                  >
                    {crumb.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <h1 className="font-heading text-4xl font-bold uppercase text-white md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-lg text-gray-400 max-w-2xl">{subtitle}</p>
        )}
        <div className="mt-6 h-1 w-20 bg-[#E85D04]" />
      </div>
    </section>
  )
}
