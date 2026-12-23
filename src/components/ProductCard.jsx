import { Heart, Plus, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useWishlist } from '../hooks/useWishlist'

export default function ProductCard({ product, onAdded }) {
  const { addItem } = useCart()
  const { toggleItem, isWishlisted } = useWishlist()
  const discount = Math.round((1 - product.price / product.originalPrice) * 100)
  const add = () => { addItem(product); onAdded(`${product.name} added to your bag`) }
  return <article className="product-card"><div className="product-image-wrap"><Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}><img src={product.image} alt={product.name} loading="lazy"/></Link><div className="product-badges">{product.badge && <span className={`product-label ${product.badge === 'Bestseller' ? 'label-dark' : ''}`}>{product.badge}</span>}<span className="discount-label">-{discount}%</span></div><button className={`heart-button ${isWishlisted(product.id) ? 'liked' : ''}`} onClick={() => toggleItem(product)} aria-label={isWishlisted(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}><Heart size={18} fill={isWishlisted(product.id) ? 'currentColor' : 'none'} /></button><button className="quick-add" onClick={add} aria-label={`Add ${product.name} to cart`}><Plus size={19}/></button></div><div className="product-info"><span className="product-category">{product.category}</span><Link className="product-title-link" to={`/product/${product.id}`}><h3>{product.name}</h3></Link><div className="product-rating"><Star size={14} fill="currentColor"/><strong>{product.rating.toFixed(1)}</strong><span>({product.reviews || 0})</span></div><div className="product-price"><strong>${product.price.toFixed(2)}</strong><del>${product.originalPrice.toFixed(2)}</del></div><button className="add-button" onClick={add}>Add to bag <Plus size={15}/></button></div></article>
}