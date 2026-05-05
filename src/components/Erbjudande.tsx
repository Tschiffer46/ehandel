const tracks = [
  {
    label: 'Spår A',
    title: 'Ny e-butik från grunden',
    features: [
      'Shopify-uppsättning anpassad efter er affär och era produkter',
      'Design som matchar ert varumärke — inga generiska mallar',
      'Produkter, kategorier, betalning (Klarna, Swish, kort) och frakt',
      'Domän, e-post, GDPR, cookies — allt det praktiska',
      'Lansering och utbildning så ni klarar den dagliga driften själva',
    ],
  },
  {
    label: 'Spår B',
    title: 'Förbättra eller migrera befintlig butik',
    features: [
      'Genomlysning av nuvarande butik (Shopify, Shopware, WooCommerce, Magento, Wix...)',
      'Migrering till Shopify från äldre plattformar utan att tappa SEO eller ordrar',
      'Konverteringsoptimering: kassa, produktsidor, mobilupplevelse',
      'Integrationer mot bokföring, lager, e-post och annonsering',
      'Löpande rådgivning — vi finns kvar när ni behöver oss',
    ],
  },
]

export default function Erbjudande() {
  return (
    <section id="erbjudande" className="py-24 bg-e-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-e-dark text-center mb-4">
          Två sätt vi hjälper
        </h2>
        <p className="text-e-mid text-center mb-14 max-w-2xl mx-auto leading-relaxed">
          Ska ni öppna en helt ny e-butik, eller har ni redan en som inte
          levererar som ni hoppats? Vi gör båda — och pratar gärna igenom vilket
          som passar er.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {tracks.map((track) => (
            <div
              key={track.label}
              className="bg-e-cream rounded-2xl border border-e-border p-8 shadow-sm flex flex-col"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-e-clay mb-3">
                {track.label}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-e-dark mb-6">
                {track.title}
              </h3>
              <ul className="space-y-3 flex-1">
                {track.features.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 text-e-olive mt-0.5 flex-shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-e-mid text-sm leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-e-mid mt-10 max-w-2xl mx-auto italic">
          För B2B, flera marknader eller verksamheter med tunga integrationer tar
          vi även Shopware-uppdrag.
        </p>
      </div>
    </section>
  )
}
