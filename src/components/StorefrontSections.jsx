import { useMemo, useState } from 'react'
import { ArrowRight, Check, Headphones, HeartHandshake, RotateCcw, ShieldCheck, Truck } from 'lucide-react'
import { products } from '../data/products'
import ProductCard from './ProductCard'

export function TrendingSection({ onAdded }) {
  const [shelf, setShelf] = useState('Trending')
  const shelves = ['Trending', 'Best sellers', 'New arrivals', "Today’s deals", 'Recommended']
  const featured = useMemo(() => {
    if (shelf === 'Best sellers') return products.filter((item) => item.badge === 'Bestseller').slice(0, 4)
    if (shelf === 'New arrivals') return products.filter((item) => item.badge === 'New arrival').slice(0, 4)
    if (shelf === "Today’s deals") return [...products].sort((a, b) => (1 - b.price / b.originalPrice) - (1 - a.price / a.originalPrice)).slice(0, 4)
    if (shelf === 'Recommended') return [...products].sort((a, b) => b.rating - a.rating).slice(0, 4)
    return products.filter((item) => item.trending).slice(0, 4)
  }, [shelf])
  return <section className="trending-section"><div className="section trending-inner"><div className="section-heading"><div><span className="eyebrow">A LITTLE INSPIRATION, JUST FOR YOU</span><h2>Find your next <em>favourite</em></h2></div><span className="trending-mark">✳ CURATED FOR THE EVERYDAY</span></div><div className="discovery-tabs" role="tablist" aria-label="Curated product collections">{shelves.map((item) => <button key={item} role="tab" aria-selected={shelf === item} className={shelf === item ? 'active' : ''} onClick={() => setShelf(item)}>{item}</button>)}</div><div className="trending-grid">{featured.map((product) => <ProductCard key={product.id} product={product} onAdded={onAdded}/>)}</div></div></section>
}

export function PromoBanner() {
  return <section className="promo-section section" id="deals"><div className="promo-copy"><span className="eyebrow">THE LITTLE EXTRAS, FOR LESS</span><h2>Big Deals.<br/><em>Better Living.</em></h2><p>Discover exclusive offers on your favourite products. A little treat, just because.</p><button className="button button-white" onClick={() => document.querySelector('#shop')?.scrollIntoView({ behavior: 'smooth' })}>Shop deals <ArrowRight size={16}/></button><span className="promo-stamp"><strong>UP TO</strong><b>40%</b><small>OFF SELECT FINDS</small></span></div><div className="promo-image"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1100&q=90" alt="Beautifully styled seasonal fashion pieces"/><div className="promo-image-label">A GOOD DEAL LOOKS GOOD ON YOU.</div></div></section>
}

export function Features() {
  const features = [{ icon: Truck, title: 'Free delivery', text: 'Fast and convenient delivery, on us.' }, { icon: ShieldCheck, title: 'Secure shopping', text: 'A safe and reliable shopping experience.' }, { icon: RotateCcw, title: 'Easy returns', text: 'Hassle-free returns, made simple.' }, { icon: Headphones, title: 'Here to help', text: 'Friendly customer care when you need it.' }]
  return <section className="section features-section" id="about"><div className="section-heading"><div><span className="eyebrow">THE NEXACART PROMISE</span><h2>Good shopping, <em>made easy.</em></h2></div><p>Little details that make the whole experience better.</p></div><div className="features-grid">{features.map(({ icon: Icon, title, text }, index) => <article className="feature-card" key={title}><span className="feature-icon"><Icon size={22}/></span><span className="feature-number">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="brand-note"><HeartHandshake size={20}/><span>We believe good things should feel good, from the first click to the front door.</span><Check size={17}/></div></section>
}

export function Newsletter({ notify }) {
  const submit = (event) => { event.preventDefault(); const email = new FormData(event.currentTarget).get('email'); if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { notify('Please enter a valid email address'); return } event.currentTarget.reset(); notify('You’re on the list! Keep an eye on your inbox.') }
  return <section className="newsletter-section"><div className="newsletter-inner"><span className="newsletter-spark">✳</span><div><span className="eyebrow">A LITTLE GOOD IN YOUR INBOX</span><h2>Good things come to <em>those who subscribe.</em></h2><p>Get first dibs on new arrivals, thoughtful edits and offers worth opening.</p></div><form onSubmit={submit} className="newsletter-form"><label className="sr-only" htmlFor="newsletter-email">Your email address</label><input id="newsletter-email" name="email" type="email" placeholder="Your email address" required/><button type="submit">Count me in <ArrowRight size={16}/></button></form><small>By subscribing, you agree to receive the occasional lovely email. Unsubscribe anytime.</small></div></section>
}