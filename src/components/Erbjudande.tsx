const tracks = [
  {
    title: 'En ny butik',
    features: [
      'Uppsättning i Shopify efter era produkter',
      'Design som passar ert varumärke',
      'Betalning, frakt, domän och cookies',
      'Genomgång så att ni kan sköta butiken själva',
    ],
  },
  {
    title: 'Hjälp med en befintlig butik',
    features: [
      'Genomgång av butiken ni har i dag',
      'Förbättring av kassa, produktsidor och mobilvy',
      'Flytt till Shopify från en annan plattform',
    ],
  },
]

export default function Erbjudande() {
  return (
    <section className="section section-sky" id="erbjudande">
      <div className="wrap">
        <div className="section-head">
          <h2>Det här kan vi hjälpa till med</h2>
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
      </div>
    </section>
  )
}
