export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-text">
        <h1>Shopify-butiker som säljer, byggda av entreprenörer.</h1>
        <p className="lead">
          Vi bygger nya e-butiker och förbättrar befintliga. Främst på Shopify, även på Shopware för
          komplexa behov. Allt med fötterna i Skåne och förståelse för småföretagets verklighet.
        </p>
        <div className="actions">
          <a className="button" href="#kontakt">Boka kostnadsfritt samtal</a>
          <a className="button button-quiet" href="#erbjudande">Se vad vi gör</a>
        </div>
      </div>
      <div className="horizon">
        <div className="wrap horizon-row is-single">
          <div className="shot">
            <img src="/azprofil-butik.jpg" width="1279" height="640" alt="AZ Profils butik för profilkläder" />
          </div>
        </div>
      </div>
    </section>
  )
}
