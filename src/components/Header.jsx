import { useState } from 'react'
import { Heart, Headphones, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useWishlist } from '../hooks/useWishlist'

export default function Header({ onSearch, search, onWishlist, wishlistOnly, onCategory, onHome }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const navigate = useNavigate()
  const { itemCount, setIsOpen } = useCart()
  const { items } = useWishlist()
  const go = (id) => { setMenuOpen(false); document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' }) }
  const pickCategory = (category) => { setMenuOpen(false); onCategory?.(category); navigate('/'); window.setTimeout(() => go('#shop'), 20) }
  const goHome = () => { setMenuOpen(false); onHome?.(); navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  return <header className="market-header">
    <div className="announcement-bar"><div><span className="announcement-offer"><i/> THE GOOD FINDS EVENT <b>— up to 40% off</b></span><span className="announcement-center"><ShoppingBag size={13}/> Free delivery on orders over $50</span><a href="mailto:hello@nexacart.com"><Headphones size={14}/> Need a hand?</a></div></div>
    <div className="site-header"><div className="header-inner">
      <Link className="brand" to="/" onClick={goHome} aria-label="NexaCart home"><span className="brand-mark"><ShoppingBag size={21} strokeWidth={2.2} /></span><span>Nexa<span>Cart</span><small>A smarter way to shop.</small></span></Link>
      <label className={`search-box ${searchOpen ? 'search-active' : ''}`}><Search size={18} /><input value={search} onChange={(event) => { onSearch(event.target.value); if (event.target.value) navigate('/') }} placeholder="Search for phones, laptops, headphones..." aria-label="Search products" />{search && <button className="search-clear" aria-label="Clear search" onClick={() => onSearch('')}><X size={15} /></button>}</label>
      <div className="header-actions">
        <Link className="header-action-link" to="/account" aria-label="My account"><span className="header-icon"><UserRound size={20}/></span><span className="action-label">Account<small>Hi, Alex</small></span></Link>
        <button className={`header-action-link ${wishlistOnly ? 'is-active' : ''}`} onClick={onWishlist} aria-label="Show wishlist"><span className="header-icon"><Heart size={20}/><span className="count-badge">{items.length}</span></span><span className="action-label">Wishlist<small>Saved finds</small></span></button>
        <button className="header-action-link" onClick={() => setIsOpen(true)} aria-label="Open cart"><span className="header-icon"><ShoppingBag size={20}/><span className="count-badge">{itemCount}</span></span><span className="action-label">Bag<small>{itemCount} items</small></span></button>
        <button className="mobile-search icon-button" aria-label="Show search" onClick={() => setSearchOpen(!searchOpen)}><Search size={20} /></button>
        <button className="menu-toggle icon-button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={21} /> : <Menu size={21} />}</button>
      </div>
    </div></div>
    <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation"><div className="nav-inner"><button onClick={goHome}>Home</button>{['Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Accessories'].map((category) => <button key={category} onClick={() => pickCategory(category)}>{category}</button>)}<button className="deals-nav" onClick={() => { navigate('/'); setMenuOpen(false); window.setTimeout(() => go('#deals'), 20) }}>✦ Deals</button></div></nav>
  </header>
}