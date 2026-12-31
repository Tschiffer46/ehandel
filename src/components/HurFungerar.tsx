const steps = [
  {
    title: 'Vi pratar',
    description: 'Ni berättar om er butik och vad ni behöver. Samtalet kostar inget.',
  },
  {
    title: 'Förslag och offert',
    description: 'Ett upplägg med fast pris eller löpande, utan bindning.',
  },
  {
    title: 'Vi bygger',
    description: 'Korta avstämningar varje vecka. Ni ser hur butiken växer fram.',
  },
  {
    title: 'Lansering',
    description: 'Vi öppnar butiken tillsammans och går igenom hur ni sköter den.',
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
