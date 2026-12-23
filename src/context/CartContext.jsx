import { useState } from 'react'
import { CartContext, readCart } from './cart'

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart)
  const [isOpen, setIsOpen] = useState(false)
  const save = (nextOrUpdate) => setItems((current) => {
    const next = typeof nextOrUpdate === 'function' ? nextOrUpdate(current) : nextOrUpdate
    localStorage.setItem('nexacart-cart', JSON.stringify(next))
    return next
  })
  const addItem = (product) => {
    save((current) => {
      const found = current.find((item) => item.id === product.id)
      return found ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { ...product, quantity: 1 }]
    })
  }
  const changeQuantity = (id, amount) => save((current) => current.map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item).filter((item) => item.quantity > 0))
  const removeItem = (id) => save((current) => current.filter((item) => item.id !== id))
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0)
  return <CartContext.Provider value={{ items, itemCount, subtotal, isOpen, setIsOpen, addItem, changeQuantity, removeItem }}>{children}</CartContext.Provider>
}