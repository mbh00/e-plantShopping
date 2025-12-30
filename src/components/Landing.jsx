function Landing({ onGetStarted }) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-2xl shadow-emerald-500/10">
      <img
        src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1600&q=80"
        alt="Lush indoor garden backdrop"
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900/90 to-emerald-900/60" />

      <div className="relative mx-auto max-w-6xl px-6 py-16 md:py-20 lg:py-24">
        <div className="max-w-3xl space-y-6">
          <p className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
            Paradise Nursery • Est. 1998
          </p>
          <h1
            className="text-4xl leading-tight text-white drop-shadow md:text-5xl lg:text-6xl"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Bring the serenity of curated houseplants into every room.
          </h1>
          <p className="max-w-2xl text-lg text-slate-200">
            We pair design-forward greenery with mindful care tips so your space feels alive year-round. Shop aromatic favorites, medicinal staples, and air-cleansing icons grown with sustainable methods.
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              onClick={onGetStarted}
              className="rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-300 px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-400/40 transition hover:translate-y-0.5"
            >
              Get Started
            </button>
            <button
              onClick={onGetStarted}
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/10"
            >
              Browse Plants
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[{
            title: 'Aromatic sanctuary',
            detail: 'Lavender, jasmine, and mint cultivated for vivid fragrance and calm.',
          }, {
            title: 'Medicinal favorites',
            detail: 'Aloe and peppermint companions ready for quick tonics and home remedies.',
          }, {
            title: 'Air-purifying icons',
            detail: 'Snake plants and peace lilies that filter indoor air with effortless care.',
          }].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/20"
            >
              <div className="text-sm font-semibold uppercase tracking-[0.12em] text-emerald-200">
                {card.title}
              </div>
              <p className="mt-2 text-sm text-slate-200/90">{card.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Landing
