import { useContext } from 'react'
import { WishlistContext } from '../context/wishlist'

export function useWishlist() {
  return useContext(WishlistContext)
}