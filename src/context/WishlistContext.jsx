import { useState } from 'react'
import { WishlistContext, readWishlist } from './wishlist'

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(readWishlist)
  const toggleItem = (product) => {
    const next = items.some((item) => item.id === product.id) ? items.filter((item) => item.id !== product.id) : [...items, product]
    setItems(next)
    localStorage.setItem('nexacart-wishlist', JSON.stringify(next))
  }
  return <WishlistContext.Provider value={{ items, toggleItem, isWishlisted: (id) => items.some((item) => item.id === id) }}>{children}</WishlistContext.Provider>
}