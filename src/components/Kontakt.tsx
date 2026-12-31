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
    <section className="section contact" id="kontakt">
      <div className="wrap contact-grid">
        <div className="stack">
          <h2>Hör av er</h2>
          <p className="lead">Berätta kort om er affär eller vad ni vill nå, så bokar vi ett samtal. Inga säljare, inga formulär-pingbacks, bara ett mejl från oss.</p>
        </div>

        {status === 'success' ? (
          <div className="form">
            <h3>Tack för ert meddelande.</h3>
            <p>Vi hör av oss inom kort.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="form">
            <input type="hidden" name="source" value="ehandel" />
            <label>
              <span>Namn *</span>
              <input
                id="namn"
                name="namn"
                type="text"
                required
                placeholder="Ditt namn"
              />
            </label>
            <label>
              <span>E-post *</span>
              <input
                id="epost"
                name="epost"
                type="email"
                required
                placeholder="din@epost.se"
              />
            </label>
            <label>
              <span>Telefon</span>
              <input
                id="telefon"
                name="telefon"
                type="tel"
                placeholder="070-000 00 00"
              />
            </label>
            <label>
              <span>Vad gäller det?</span>
              <select
                id="arende"
                name="arende"
                defaultValue=""
              >
                <option value="" disabled>Välj alternativ</option>
                <option value="ny-butik">Ny e-butik</option>
                <option value="forbattra">Förbättra befintlig butik</option>
                <option value="diskutera">Vet inte än / vill diskutera</option>
              </select>
            </label>
            <label>
              <span>Meddelande *</span>
              <textarea
                id="meddelande"
                name="meddelande"
                required
                rows={5}
                className="resize-y"
                placeholder="Berätta kort om er affär eller vad ni vill nå..."
              />
            </label>

            {status === 'error' && (
              <p className="form-error">
                Något gick fel. Försök igen om en liten stund.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="button"
            >
              {status === 'submitting' ? 'Skickar...' : 'Skicka meddelande'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
