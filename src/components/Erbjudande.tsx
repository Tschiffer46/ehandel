const tracks = [
  {
    title: 'Ny e-butik från grunden',
    features: [
      'Shopify-uppsättning anpassad efter er affär och era produkter',
      'Design som matchar ert varumärke, inga generiska mallar',
      'Produkter, kategorier, betalning (Klarna, Swish, kort) och frakt',
      'Domän, e-post, GDPR, cookies och allt det praktiska',
      'Lansering och utbildning så ni klarar den dagliga driften själva',
    ],
  },
  {
    title: 'Förbättra eller migrera befintlig butik',
    features: [
      'Genomlysning av nuvarande butik (Shopify, Shopware, WooCommerce, Magento, Wix...)',
      'Migrering till Shopify från äldre plattformar utan att tappa SEO eller ordrar',
      'Konverteringsoptimering: kassa, produktsidor, mobilupplevelse',
      'Integrationer mot bokföring, lager, e-post och annonsering',
      'Löpande rådgivning. Vi finns kvar när ni behöver oss',
    ],
  },
]

export default function Erbjudande() {
  return (
    <section className="section section-sky" id="erbjudande">
      <div className="wrap">
        <div className="section-head">
          <h2>Två sätt vi hjälper</h2>
          <p className="lead">
            Ska ni öppna en helt ny e-butik, eller har ni redan en som inte levererar som ni hoppats?
            Vi gör båda och pratar gärna igenom vilket som passar er.
          </p>
        </div>
        <div className="columns">
          {tracks.map((track) => (
            <div className="column" key={track.title}>
              <h3>{track.title}</h3>
              <ul className="ticks">
                {track.features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="small mt-10">
          För B2B, flera marknader eller verksamheter med tunga integrationer tar vi även
          Shopware-uppdrag.
        </p>
      </div>
    </section>
  )
}
