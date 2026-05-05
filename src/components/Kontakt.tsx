import { useState, FormEvent } from 'react'

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

export default function Kontakt() {
  const [status, setStatus] = useState<FormStatus>('idle')

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const response = await fetch('https://formspree.io/f/xreawgqr', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (response.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="kontakt" className="py-24 bg-e-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-e-dark text-center mb-4">
          Hör av er
        </h2>
        <p className="text-e-mid text-center mb-12 max-w-xl mx-auto leading-relaxed">
          Berätta kort om er affär eller vad ni vill nå, så bokar vi ett samtal.
          Inga säljare, inga formulär-pingbacks — bara ett mejl från oss.
        </p>

        <div className="bg-e-light rounded-2xl border border-e-border p-8 shadow-sm">
          {status === 'success' ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">✓</div>
              <h3 className="font-serif text-xl font-semibold text-e-dark mb-2">
                Tack för ert meddelande!
              </h3>
              <p className="text-e-mid">Vi hör av oss inom kort.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <input type="hidden" name="source" value="ehandel" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="namn" className="block text-sm font-medium text-e-dark mb-1">
                    Namn <span className="text-e-clay">*</span>
                  </label>
                  <input
                    id="namn"
                    name="namn"
                    type="text"
                    required
                    className="w-full px-4 py-2.5 bg-e-cream border border-e-border rounded-xl text-e-dark focus:outline-none focus:ring-2 focus:ring-e-clay"
                    placeholder="Ditt namn"
                  />
                </div>
                <div>
                  <label htmlFor="epost" className="block text-sm font-medium text-e-dark mb-1">
                    E-post <span className="text-e-clay">*</span>
                  </label>
                  <input
                    id="epost"
                    name="epost"
                    type="email"
                    required
                    className="w-full px-4 py-2.5 bg-e-cream border border-e-border rounded-xl text-e-dark focus:outline-none focus:ring-2 focus:ring-e-clay"
                    placeholder="din@epost.se"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="telefon" className="block text-sm font-medium text-e-dark mb-1">
                    Telefon
                  </label>
                  <input
                    id="telefon"
                    name="telefon"
                    type="tel"
                    className="w-full px-4 py-2.5 bg-e-cream border border-e-border rounded-xl text-e-dark focus:outline-none focus:ring-2 focus:ring-e-clay"
                    placeholder="070-000 00 00"
                  />
                </div>
                <div>
                  <label htmlFor="arende" className="block text-sm font-medium text-e-dark mb-1">
                    Vad gäller det?
                  </label>
                  <select
                    id="arende"
                    name="arende"
                    defaultValue=""
                    className="w-full px-4 py-2.5 bg-e-cream border border-e-border rounded-xl text-e-dark focus:outline-none focus:ring-2 focus:ring-e-clay"
                  >
                    <option value="" disabled>Välj alternativ</option>
                    <option value="ny-butik">Ny e-butik</option>
                    <option value="forbattra">Förbättra befintlig butik</option>
                    <option value="diskutera">Vet inte än / vill diskutera</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="meddelande" className="block text-sm font-medium text-e-dark mb-1">
                  Meddelande <span className="text-e-clay">*</span>
                </label>
                <textarea
                  id="meddelande"
                  name="meddelande"
                  required
                  rows={5}
                  className="w-full px-4 py-2.5 bg-e-cream border border-e-border rounded-xl text-e-dark focus:outline-none focus:ring-2 focus:ring-e-clay resize-none"
                  placeholder="Berätta kort om er affär eller vad ni vill nå..."
                />
              </div>

              {status === 'error' && (
                <p className="text-e-clay-d text-sm">
                  Något gick fel. Försök igen om en liten stund.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-3 bg-e-clay hover:bg-e-clay-d disabled:opacity-60 text-white font-semibold rounded-xl text-lg transition-colors"
              >
                {status === 'submitting' ? 'Skickar...' : 'Skicka meddelande'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
