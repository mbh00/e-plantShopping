import { useState } from 'react'
import Landing from './components/Landing'
import Navbar from './components/Navbar'
import ProductGrid from './components/ProductGrid'
import CartPage from './components/CartPage'
import AboutUs from './components/AboutUs'
import { plantCatalog } from './data/plants'
import './App.css'

function App() {
  const [page, setPage] = useState('landing')

  return (
    <div className="min-h-screen pb-16 text-slate-100">
      <Navbar currentPage={page} onNavigate={setPage} />
      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-10">
        {page === 'landing' && <Landing onGetStarted={() => setPage('products')} />}
        {page === 'about' && <AboutUs onShop={() => setPage('products')} />}
        {page === 'products' && (
          <ProductGrid plants={plantCatalog} onNavigateToCart={() => setPage('cart')} />
        )}
        {page === 'cart' && <CartPage onContinueShopping={() => setPage('products')} />}
      </main>
    </div>
  )
}

export default App
