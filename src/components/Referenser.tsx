const parts = [
  {
    title: 'En egen butik per kund',
    description:
      'Varje förening eller företag får ett utvalt sortiment med sin egen logotyp. Medlemmar och anställda loggar in med en butikskod.',
  },
  {
    title: 'Rabatten ligger i priset',
    description: 'Kunden ser sitt eget pris direkt i butiken och behöver inte komma ihåg någon rabattkod.',
  },
  {
    title: 'Beställning utan listor',
    description:
      'Var och en beställer själv. Föreningen eller kontoret slipper förskott, lager och listor att samla in.',
  },
]

export default function Referenser() {
  return (
    <section className="section" id="referenser">
      <div className="wrap">
        <div className="section-head">
          <h2>Vi arbetar med Shopify i dag</h2>
          <p className="lead">
            AZ Profil i Lund säljer profilkläder till föreningar och företag. Vi har byggt deras
            butik i Shopify, <a href="https://butik.azprofil.se">butik.azprofil.se</a>.
          </p>
        </div>
        <div className="columns">
          {parts.map((part) => (
            <div className="column" key={part.title}>
              <h3>{part.title}</h3>
              <p>{part.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-10">
          <a href="#kontakt">Hör av er</a> om ni vill veta mer om hur butiken är byggd.
        </p>
      </div>
    </section>
  )
}
