import { createContext } from 'react'

export const CartContext = createContext(null)

export function readCart() {
  try { return JSON.parse(localStorage.getItem('nexacart-cart') || '[]') } catch { return [] }
}