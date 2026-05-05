export default function Footer() {
  return (
    <footer className="bg-e-dark text-white/70 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-serif font-semibold text-white text-base mb-3">
              Företag
            </h3>
            <ul className="space-y-1.5 text-sm">
              <li>Agile Transition AB</li>
              <li>Södra Sverige</li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-white text-base mb-3">
              På sidan
            </h3>
            <ul className="space-y-1.5 text-sm">
              <li><a href="#erbjudande" className="hover:text-white transition-colors">Erbjudande</a></li>
              <li><a href="#hur-fungerar-det" className="hover:text-white transition-colors">Så jobbar vi</a></li>
              <li><a href="#om-oss" className="hover:text-white transition-colors">Om oss</a></li>
              <li><a href="#kontakt" className="hover:text-white transition-colors">Kontakt</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif font-semibold text-white text-base mb-3">
              Våra andra tjänster
            </h3>
            <ul className="space-y-1.5 text-sm">
              <li>
                <a
                  href="https://hemsidor.agiletransition.se"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Hemsidor
                </a>
              </li>
              <li>
                <a
                  href="https://www.agiletransition.se"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Konsult &amp; rådgivning
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-sm text-white/50">
          © 2026 Agile Transition AB
        </div>
      </div>
    </footer>
  )
}
