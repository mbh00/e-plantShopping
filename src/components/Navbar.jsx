import { useSelector } from 'react-redux'
import { selectCartCount } from '../store/cartSlice'

const navLinks = [
  { id: 'landing', label: 'Landing' },
  { id: 'about', label: 'About' },
  { id: 'products', label: 'Plants' },
  { id: 'cart', label: 'Cart' },
]

function Navbar({ currentPage, onNavigate }) {
  const totalItems = useSelector(selectCartCount)

  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-slate-950/80 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-emerald-400/80 via-teal-400/70 to-sky-500/70 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <span className="text-slate-900 font-bold">PN</span>
          </div>
          <div>
            <div className="text-sm uppercase tracking-[0.2em] text-emerald-200/80">Paradise</div>
            <div className="text-xl font-semibold">Nursery</div>
          </div>
        </div>

        <nav className="flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className={`relative transition-colors duration-200 ${
                currentPage === link.id ? 'text-emerald-300' : 'text-slate-200 hover:text-white'
              }`}
            >
              {link.label}
              {currentPage === link.id && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        <button
          onClick={() => onNavigate('cart')}
          className="relative inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 border border-white/10 hover:bg-white/15 transition"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-cyan-400 text-slate-900 font-bold shadow-inner">
            🛒
          </span>
          <span>Cart</span>
          <span className="ml-1 inline-flex h-6 min-w-[1.75rem] items-center justify-center rounded-full bg-emerald-400 text-slate-900 text-xs font-bold">
            {totalItems}
          </span>
        </button>
      </div>
    </header>
  )
}

export default Navbar
