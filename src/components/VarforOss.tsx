const points = [
  {
    title: 'Skånska entreprenörer',
    description:
      'Vi är två som tar hand om er butik personligen. Inga juniora konsulter, inga eskaleringar till "någon annan i teamet".',
  },
  {
    title: 'Affärsförståelse, inte bara teknik',
    description:
      'Vi har lett digitala produkter på stora internationella företag. Den erfarenheten tar vi nu med oss till småföretagets vardag.',
  },
  {
    title: 'Långsiktiga relationer',
    description:
      'Vi tar inte projekt, vi tar relationer. Målet är att ni ska kunna lita på oss om ett år och om fem.',
  },
  {
    title: 'Pragmatik före tech-trender',
    description:
      'Vi väljer Shopify för att det fungerar för er, inte för att vi måste. Om det är fel verktyg säger vi det.',
  },
]

export default function VarforOss() {
  return (
    <section className="section section-sky" id="varfor-oss">
      <div className="wrap">
        <div className="section-head">
          <h2>Varför Agile Transition</h2>
        </div>
        <dl className="terms">
          {points.map((point) => (
            <div key={point.title}>
              <dt>{point.title}</dt>
              <dd>{point.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
