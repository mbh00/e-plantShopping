function AboutUs({ onShop }) {
  const pillars = [
    {
      title: 'Sustainable growing',
      detail: 'Partner farms use rainwater capture, beneficial insects, and peat-free mixes to keep every plant healthy.',
    },
    {
      title: 'Design-first curation',
      detail: 'We select foliage with sculptural silhouettes, rich aroma, and easy care so any room can thrive.',
    },
    {
      title: 'Guidance for every space',
      detail: 'Care cards and styling tips accompany each plant to help you create calm corners and bold focal points.',
    },
  ]

  const stats = [
    { label: 'Years cultivating calm', value: '25+' },
    { label: 'Houseplants shipped', value: '120K' },
    { label: 'Repeat customers', value: '82%' },
  ]

  return (
    <section className="space-y-10">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/80 shadow-2xl shadow-emerald-500/15">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-slate-900 to-slate-950" />
        <div className="relative grid gap-8 px-6 py-12 md:grid-cols-2 md:items-center md:px-10 lg:px-12">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">About Paradise Nursery</p>
            <h1 className="text-3xl font-semibold text-white md:text-4xl" style={{ fontFamily: 'Playfair Display, serif' }}>
              We are a design-forward houseplant studio rooted in mindful growing.
            </h1>
            <p className="text-base text-slate-200">
              Since 1998, our team of growers, stylists, and horticulturists has paired beautiful foliage with practical guidance. We believe every home deserves a calm, breathable atmosphere shaped by living design.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={onShop}
                className="rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-300 px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-400/40 hover:translate-y-0.5 transition"
              >
                Shop the collection
              </button>
              <button
                onClick={onShop}
                className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/10"
              >
                View plants
              </button>
            </div>
          </div>
          <div className="grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-lg shadow-black/20 sm:grid-cols-2">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
                <div className="text-2xl font-bold text-emerald-200">{stat.value}</div>
                <div className="text-sm uppercase tracking-[0.16em] text-slate-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {pillars.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-lg shadow-black/20"
          >
            <div className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-200">{item.title}</div>
            <p className="mt-2 text-sm text-slate-200">{item.detail}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900 via-slate-900/80 to-emerald-900/60 p-6 shadow-xl shadow-emerald-500/20">
        <div className="grid gap-6 md:grid-cols-2 md:items-center">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-200">How we source</p>
            <h2 className="text-2xl font-semibold text-white">Transparent, low-impact sourcing for healthier homes.</h2>
            <p className="text-sm text-slate-200">
              We work directly with family-run greenhouses across temperate and tropical regions, prioritizing organic pest management, recyclable packaging, and minimal transit stress. Every plant is acclimated before shipping so it can settle quickly in your space.
            </p>
          </div>
          <div className="grid gap-3 text-sm text-slate-200">
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-300" aria-hidden />
              <div>
                <div className="font-semibold text-white">Packaging with purpose</div>
                <p className="text-slate-300">Recyclable sleeves, compostable fillers, and moisture-safe wraps keep foliage protected without excess waste.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-300" aria-hidden />
              <div>
                <div className="font-semibold text-white">Climate-smart logistics</div>
                <p className="text-slate-300">Seasonal heat and cold packs ship as needed, and routes are optimized to shorten time-in-box.</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
              <span className="mt-1 h-2 w-2 rounded-full bg-emerald-300" aria-hidden />
              <div>
                <div className="font-semibold text-white">Care that continues</div>
                <p className="text-slate-300">Weekly tips, seasonal reminders, and direct chat with our greenhouse team keep your plants thriving.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs
