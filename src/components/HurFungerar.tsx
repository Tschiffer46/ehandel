const steps = [
  {
    title: 'Vi pratar',
    description: 'Ett kostnadsfritt samtal där ni berättar om er affär och vad ni vill nå. Vi lyssnar.',
  },
  {
    title: 'Förslag och offert',
    description: 'Tydligt upplägg, fast pris eller löpande, ingen bindning. Ni vet vad ni får.',
  },
  {
    title: 'Vi bygger',
    description: 'Korta avstämningar varje vecka. Ni ser hur det växer fram, inget gissningsarbete i slutet.',
  },
  {
    title: 'Lansering',
    description: 'Vi går live tillsammans. Utbildning så ni kan driva butiken själva från dag ett.',
  },
  {
    title: 'Vi finns kvar',
    description: 'Som rådgivare, support eller utvecklingspartner när butiken växer. Aldrig påtvingat.',
  },
]

export default function HurFungerar() {
  return (
    <section className="section" id="hur-fungerar-det">
      <div className="wrap">
        <div className="section-head">
          <h2>Så jobbar vi tillsammans</h2>
        </div>
        <ol className="columns steps">
          {steps.map((step) => (
            <li className="column" key={step.title}>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
