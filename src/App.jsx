import { useEffect, useMemo, useRef, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { useCart } from './hooks/useCart'
import { useWishlist } from './hooks/useWishlist'
import Header from './components/Header'
import Hero from './components/Hero'
import CategorySection from './components/CategorySection'
import ProductSection from './components/ProductSection'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import { Features, Newsletter, PromoBanner, TrendingSection } from './components/StorefrontSections'
import { products } from './data/products'
import AccountPage from './pages/AccountPage'
import ProductDetails from './pages/ProductDetails'
import './App.css'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function StorefrontHome({ search, setSearch, category, setCategory, sort, setSort, wishlistOnly, setWishlistOnly, notify }) {
  const { items: savedItems } = useWishlist()
  const visibleProducts = useMemo(() => {
    let result = wishlistOnly ? savedItems : products
    if (category !== 'All Products') result = result.filter((product) => product.category === category || product.group === category)
    if (search.trim()) {
      const query = search.trim().toLowerCase()
      result = result.filter((product) => `${product.name} ${product.category} ${product.group} ${product.description}`.toLowerCase().includes(query))
    }
    if (sort === 'low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'high') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)
    return result
  }, [category, search, sort, wishlistOnly, savedItems])
  const resetFilters = () => { setCategory('All Products'); setSearch(''); setSort('featured'); setWishlistOnly(false) }
  const selectCategory = (selected) => {
    setCategory(selected)
    setWishlistOnly(false)
    document.querySelector('#shop')?.scrollIntoView({ behavior: 'smooth' })
  }
  return <>
    <main>
      <Hero/>
      <CategorySection onSelect={selectCategory} activeCategory={category}/>
      <ProductSection products={visibleProducts} category={category} onCategory={(value) => { setCategory(value); setWishlistOnly(false) }} sort={sort} onSort={setSort} search={search} wishlistOnly={wishlistOnly} onAdded={notify} onClear={resetFilters} wishlistCount={savedItems.length}/>
      <TrendingSection onAdded={notify}/>
      <PromoBanner/>
      <Features/>
      <Newsletter notify={notify}/>
    </main>
  </>
}

function Storefront() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All Products')
  const [sort, setSort] = useState('featured')
  const [wishlistOnly, setWishlistOnly] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)
  const navigate = useNavigate()
  const { setIsOpen } = useCart()
  const notify = (message) => { setToast(message); window.clearTimeout(toastTimer.current); toastTimer.current = window.setTimeout(() => setToast(''), 3000) }
  const toggleWishlistView = () => {
    const next = !wishlistOnly
    setWishlistOnly(next)
    setCategory('All Products')
    setSearch('')
    navigate('/')
    if (next) window.setTimeout(() => document.querySelector('#shop')?.scrollIntoView({ behavior: 'smooth' }), 20)
  }
  const goHome = () => { setCategory('All Products'); setSearch(''); setSort('featured'); setWishlistOnly(false) }
  const selectNavigationCategory = (selected) => { setCategory(selected); setWishlistOnly(false); setSearch('') }
  return <>
    <Header search={search} onSearch={setSearch} onWishlist={toggleWishlistView} wishlistOnly={wishlistOnly} onCategory={selectNavigationCategory} onHome={goHome}/>
    <Routes>
      <Route path="/" element={<StorefrontHome search={search} setSearch={setSearch} category={category} setCategory={setCategory} sort={sort} setSort={setSort} wishlistOnly={wishlistOnly} setWishlistOnly={setWishlistOnly} notify={notify}/>}/>
      <Route path="/product/:productId" element={<ProductDetails notify={notify}/>}/>
      <Route path="/account" element={<AccountPage notify={notify}/>}/>
      <Route path="/account/orders" element={<AccountPage page="orders" notify={notify}/>}/>
      <Route path="/account/addresses" element={<AccountPage page="addresses" notify={notify}/>}/>
      <Route path="/account/wishlist" element={<AccountPage page="wishlist" notify={notify}/>}/>
      <Route path="/account/help" element={<AccountPage page="help" notify={notify}/>}/>
      <Route path="*" element={<StorefrontHome search={search} setSearch={setSearch} category={category} setCategory={setCategory} sort={sort} setSort={setSort} wishlistOnly={wishlistOnly} setWishlistOnly={setWishlistOnly} notify={notify}/>}/>
    </Routes>
    <Footer/>
    <CartDrawer notify={notify}/>
    <div className={`toast ${toast ? 'toast-visible' : ''}`} role="status" aria-live="polite"><span className="toast-check">✓</span>{toast}<button aria-label="Open bag" onClick={() => setIsOpen(true)}>View bag</button></div>
  </>
}

export default function App() {
  return <BrowserRouter><ScrollToTop/><CartProvider><WishlistProvider><Storefront/></WishlistProvider></CartProvider></BrowserRouter>
}
