const steps = [
  {
    number: 1,
    title: 'Vi pratar',
    description: 'Ett kostnadsfritt samtal där ni berättar om er affär och vad ni vill nå. Vi lyssnar.',
  },
  {
    number: 2,
    title: 'Förslag och offert',
    description: 'Tydligt upplägg, fast pris eller löpande, ingen bindning. Ni vet vad ni får.',
  },
  {
    number: 3,
    title: 'Vi bygger',
    description: 'Korta avstämningar varje vecka. Ni ser hur det växer fram, inget gissningsarbete i slutet.',
  },
  {
    number: 4,
    title: 'Lansering',
    description: 'Vi går live tillsammans. Utbildning så ni kan driva butiken själva från dag ett.',
  },
  {
    number: 5,
    title: 'Vi finns kvar',
    description: 'Som rådgivare, support eller utvecklingspartner när butiken växer. Aldrig påtvingat.',
  },
]

export default function HurFungerar() {
  return (
    <section id="hur-fungerar-det" className="py-24 bg-e-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-e-dark text-center mb-14">
          Så jobbar vi tillsammans
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-e-light/60 border border-e-border rounded-xl p-6 flex flex-col"
            >
              <div className="w-10 h-10 rounded-full bg-e-clay flex items-center justify-center text-white font-serif font-semibold text-lg mb-4">
                {step.number}
              </div>
              <h3 className="font-serif font-semibold text-e-dark text-lg mb-2">
                {step.title}
              </h3>
              <p className="text-e-mid text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
