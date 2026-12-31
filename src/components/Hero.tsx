import butik from '../assets/azprofil-butik.jpg'

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-text">
        <h1>Shopify-butiker för mindre företag.</h1>
        <p className="lead">
          Vi bygger nya butiker och hjälper till med befintliga. Just nu tar vi bara mindre uppdrag.
        </p>
        <div className="actions">
          <a className="button" href="#referenser">Se ett exempel</a>
        </div>
      </div>
      <div className="horizon">
        <div className="wrap horizon-row is-single">
          <div className="shot">
            <img src={butik} width="1279" height="640" alt="AZ Profils butik för profilkläder" />
          </div>
        </div>
      </div>
    </section>
  )
}
