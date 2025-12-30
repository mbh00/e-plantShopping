import { useDispatch, useSelector } from 'react-redux'
import {
  decrement,
  increment,
  removeItem,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
} from '../store/cartSlice'

function CartItem({ item, onIncrement, onDecrement, onRemove }) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-slate-900/60 p-4 shadow-lg shadow-black/20 md:flex-row md:items-center md:justify-between">
      <div className="flex items-start gap-4">
        <div className="h-20 w-24 overflow-hidden rounded-xl border border-white/10 bg-slate-800">
          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-200">{item.category}</p>
          <h3 className="text-lg font-semibold text-white">{item.name}</h3>
          <p className="text-sm text-slate-300">${item.price.toFixed(2)} each</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center rounded-full border border-white/10 bg-white/5 text-white">
          <button
            onClick={onDecrement}
            className="h-10 w-10 rounded-l-full hover:bg-white/10"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="min-w-[3rem] text-center font-semibold">{item.quantity}</span>
          <button
            onClick={onIncrement}
            className="h-10 w-10 rounded-r-full hover:bg-white/10"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
        <div className="text-right text-sm text-slate-200">
          <div className="font-semibold text-white">${(item.quantity * item.price).toFixed(2)}</div>
          <div className="text-xs text-slate-400">Subtotal</div>
        </div>
        <button
          onClick={onRemove}
          className="rounded-full border border-rose-400/50 px-4 py-2 text-sm font-semibold text-rose-100 hover:bg-rose-400/10"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

function CartPage({ onContinueShopping }) {
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)
  const count = useSelector(selectCartCount)
  const dispatch = useDispatch()

  const handleCheckout = () => {
    alert('Checkout is mocked for this demo. Continue exploring the plants!')
  }

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900/80 via-slate-900 to-emerald-900/60 p-6 shadow-xl shadow-emerald-500/20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-emerald-200">Shopping Cart</p>
            <h2 className="text-3xl font-semibold text-white">{count} plants</h2>
            <p className="text-sm text-slate-300">Total reflects live quantities below.</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-300">Current total</div>
            <div className="text-4xl font-bold text-emerald-300">${total.toFixed(2)}</div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            onClick={onContinueShopping}
            className="rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
          >
            Continue Shopping
          </button>
          <button
            onClick={handleCheckout}
            className="rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-300 px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-emerald-500/40"
          >
            Checkout
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/20 bg-white/5 p-8 text-center text-slate-300">
          Your cart is empty. Discover a plant that fits your space.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrement={() => dispatch(increment(item.id))}
              onDecrement={() => dispatch(decrement(item.id))}
              onRemove={() => dispatch(removeItem(item.id))}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default CartPage
