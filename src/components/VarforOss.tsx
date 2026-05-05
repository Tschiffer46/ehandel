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
    <section id="varfor-oss" className="py-24 bg-e-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-e-dark text-center mb-14">
          Varför Agile Transition
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {points.map((point) => (
            <div
              key={point.title}
              className="bg-e-cream rounded-2xl border border-e-border p-7 shadow-sm"
            >
              <div className="w-10 h-1 bg-e-clay rounded-full mb-4" />
              <h3 className="font-serif font-semibold text-e-dark text-lg mb-2">
                {point.title}
              </h3>
              <p className="text-e-mid text-sm leading-relaxed">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
