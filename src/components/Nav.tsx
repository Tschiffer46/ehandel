import { useState, useEffect } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { label: 'Erbjudande', href: '#erbjudande' },
    { label: 'Så jobbar vi', href: '#hur-fungerar-det' },
    { label: 'Om oss', href: '#om-oss' },
    { label: 'Kontakt', href: '#kontakt' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-e-cream/95 backdrop-blur shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="#"
            className="font-serif font-semibold text-lg text-e-dark"
          >
            Agile Transition <span className="text-e-clay">| E-handel</span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-e-mid transition-colors hover:text-e-clay"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontakt"
              className="ml-2 px-5 py-2.5 bg-e-clay hover:bg-e-clay-d text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Boka samtal
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="lg:hidden p-2 rounded text-e-dark"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Öppna meny"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-e-cream shadow-sm border-t border-e-border">
          <div className="px-4 pt-2 pb-4 flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-2 text-e-mid font-medium hover:text-e-clay transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#kontakt"
              onClick={() => setMenuOpen(false)}
              className="mt-2 px-4 py-2 bg-e-clay hover:bg-e-clay-d text-white text-sm font-semibold rounded-xl text-center transition-colors"
            >
              Boka samtal
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
