import { addItem } from '../store/cartSlice'
import { useDispatch } from 'react-redux'

const categoryCopy = {
  Aromatic: 'Botanical perfumes that fill your sanctuary with calming, sweet notes.',
  Medicinal: 'Everyday remedies with centuries of herbal wisdom for skin and digestion.',
  'Air-Purifying': 'Low-effort greens that scrub indoor air and thrive in any light.',
  'Statement Foliage': 'Architectural leaves that turn living rooms into lush galleries.',
}

function ProductGrid({ plants, onNavigateToCart }) {
  const dispatch = useDispatch()
  const grouped = plants.reduce((acc, plant) => {
    acc[plant.category] = acc[plant.category] ? [...acc[plant.category], plant] : [plant]
    return acc
  }, {})

  const handleAdd = (plant) => {
    dispatch(addItem(plant))
  }

  return (
    <section className="space-y-10">
      {Object.entries(grouped).map(([category, items]) => (
        <div key={category} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-xl shadow-black/20">
          <div className="flex flex-col gap-2 border-b border-white/5 pb-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">{category}</div>
              <h2 className="text-2xl font-semibold text-white">{categoryCopy[category] ?? 'Hand-picked plants for mindful interiors.'}</h2>
            </div>
            <button
              onClick={onNavigateToCart}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              Go to cart
              <span aria-hidden>→</span>
            </button>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((plant) => (
              <article
                key={plant.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-emerald-300/60"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/10 to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-emerald-400/90 px-3 py-1 text-xs font-semibold text-slate-900 shadow">
                    {plant.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{plant.name}</h3>
                      <p className="text-sm text-slate-300">{plant.description}</p>
                    </div>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-bold text-emerald-200">
                      ${plant.price.toFixed(0)}
                    </span>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Houseplant</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAdd(plant)}
                        className="rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-300 px-4 py-2 text-sm font-semibold text-slate-900 shadow-md shadow-emerald-500/40 transition hover:translate-y-0.5"
                      >
                        Add to Cart
                      </button>
                      <button
                        onClick={onNavigateToCart}
                        className="rounded-full border border-white/20 px-3 py-2 text-sm text-slate-100 hover:bg-white/10"
                      >
                        View Cart
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ))}
    </section>
  )
}

export default ProductGrid
