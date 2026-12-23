import { createContext } from 'react'

export const WishlistContext = createContext(null)

export function readWishlist() {
  try { return JSON.parse(localStorage.getItem('nexacart-wishlist') || '[]') } catch { return [] }
}