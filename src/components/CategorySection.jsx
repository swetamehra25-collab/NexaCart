import { ArrowUpRight, Headphones, Home, Laptop, Shirt, Smartphone, Sparkles, Watch } from 'lucide-react'
import { categories } from '../data/products'

const categoryIcons = { smartphone: Smartphone, laptop: Laptop, headphones: Headphones, watch: Watch, shirt: Shirt, home: Home, sparkles: Sparkles }

export default function CategorySection({ onSelect, activeCategory }) {
  return <section className="section category-section" id="categories"><div className="section-heading"><div><span className="eyebrow">A WORLD OF GOOD FINDS</span><h2>Shop by <em>category</em></h2></div><p>Find your next favourite, wherever your interests take you.</p></div><div className="category-grid">{categories.map((category, index) => { const Icon = categoryIcons[category.icon] || Sparkles; return <button key={category.name} className={`category-card category-${index + 1} ${activeCategory === category.name ? 'selected' : ''}`} onClick={() => onSelect(category.name)}><img src={`https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=700&q=85`} alt=""/><span className="category-overlay"/><span className="category-content"><span className="category-icon"><Icon size={16}/></span><small>0{index + 1} / CURATED</small><strong>{category.name}</strong><span>{category.description}</span></span><span className="category-arrow"><ArrowUpRight size={18}/></span></button> })}</div></section>
}