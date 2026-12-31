import { COMPANY_NAME } from '../company'

export default function OmOss() {
  return (
    <section className="section" id="om-oss">
      <div className="wrap stack">
        <h2>Vilka är vi</h2>
        <p className="lead">
          Vi är två entreprenörer i södra Sverige som har jobbat många år i internationella
          koncerner med digital produktutveckling och affärsutveckling. Idag bygger vi vidare här
          hemma: närmare våra kunder, närmare där vi bor.
        </p>
        <p className="lead">
          Vi förstår småföretagets vardag eftersom vi själva driver eget. När ni anlitar oss får ni
          inte ett team av juniora konsulter eller en projektledare som mest mailar. Ni får oss två,
          varje gång.
        </p>
        <p className="lead">
          {COMPANY_NAME} driver flera tjänster utöver e-handel. Vi bygger även hemsidor för
          småföretag och arbetar som rådgivare inom affärs- och produktutveckling.
        </p>
        <p className="flex flex-wrap gap-6">
          <a href="https://hemsidor.agiletransition.se">Hemsidor</a>
          <a href="https://agiletransition.se">Konsult &amp; rådgivning</a>
        </p>
      </div>
    </section>
  )
}
