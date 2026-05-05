export default function OmOss() {
  return (
    <section id="om-oss" className="py-24 bg-e-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-e-dark text-center mb-10">
          Vilka är vi
        </h2>

        <div className="space-y-5 text-e-mid leading-relaxed text-lg">
          <p>
            Vi är två entreprenörer i södra Sverige som har jobbat många år i
            internationella koncerner med digital produktutveckling och
            affärsutveckling. Idag bygger vi vidare här hemma — närmare våra
            kunder, närmare där vi bor.
          </p>
          <p>
            Vi förstår småföretagets vardag eftersom vi själva driver eget. När
            ni anlitar oss får ni inte ett team av juniora konsulter eller en
            projektledare som mest mailar — ni får oss två, varje gång.
          </p>
          <p>
            Agile Transition AB driver flera tjänster utöver e-handel. Vi bygger
            även hemsidor för småföretag och arbetar som rådgivare inom affärs-
            och produktutveckling.
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="https://hemsidor.agiletransition.se"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 border border-e-clay text-e-clay hover:bg-e-clay hover:text-white font-medium rounded-xl text-sm transition-colors text-center"
          >
            Hemsidor
          </a>
          <a
            href="https://www.agiletransition.se"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 border border-e-clay text-e-clay hover:bg-e-clay hover:text-white font-medium rounded-xl text-sm transition-colors text-center"
          >
            Konsult &amp; rådgivning
          </a>
        </div>
      </div>
    </section>
  )
}
