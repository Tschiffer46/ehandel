export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-e-cream">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <p className="text-sm font-semibold tracking-widest uppercase text-e-clay mb-6">
          E-handel för småföretag
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-e-dark leading-tight mb-8">
          Shopify-butiker som säljer — byggda av entreprenörer, inte byråer.
        </h1>
        <p className="text-lg sm:text-xl text-e-mid max-w-2xl mx-auto mb-10 leading-relaxed">
          Vi bygger nya e-butiker och förbättrar befintliga. Främst på Shopify, även
          på Shopware för komplexa behov. Allt med fötterna i Skåne och förståelse
          för småföretagets verklighet.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#kontakt"
            className="px-8 py-4 bg-e-clay hover:bg-e-clay-d text-white font-semibold rounded-xl text-lg transition-colors shadow-sm"
          >
            Boka kostnadsfritt samtal
          </a>
          <a
            href="#erbjudande"
            className="px-8 py-4 border border-e-clay text-e-clay hover:bg-e-clay hover:text-white font-semibold rounded-xl text-lg transition-colors"
          >
            Se vad vi gör
          </a>
        </div>
      </div>
    </section>
  )
}
