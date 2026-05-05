export default function Referenser() {
  return (
    <section id="referenser" className="py-24 bg-e-light">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-e-dark text-center mb-4">
          Kundcase
        </h2>
        <p className="text-e-mid text-center mb-14 max-w-2xl mx-auto leading-relaxed">
          Vi arbetar just nu med våra första e-handelskunder. Konkreta case
          publiceras här inom kort. Vill ni höra vad vi har gjort under tiden?
          Hör av er, så berättar vi gärna.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="bg-e-cream rounded-xl border border-e-border p-5"
              aria-hidden="true"
            >
              <div className="aspect-square w-full rounded-lg bg-e-border/60 mb-4" />
              <div className="h-4 w-1/2 rounded bg-e-border/60 mb-3" />
              <div className="h-3 w-full rounded bg-e-border/40 mb-2" />
              <div className="h-3 w-4/5 rounded bg-e-border/40" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
