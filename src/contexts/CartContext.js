import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CART_STORAGE_KEY = 'cart_items_v1'

const CartContext = createContext(null)

function safeParseJson(value, fallback) {
  try {
    const parsed = JSON.parse(value)
    return parsed ?? fallback
  } catch {
    return fallback
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    if (typeof window === 'undefined') return []
    const raw = window.localStorage.getItem(CART_STORAGE_KEY)
    const parsed = safeParseJson(raw, [])
    return Array.isArray(parsed) ? parsed : []
  })

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo(() => {
    const addItem = (item) => {
      if (!item || !item.key) return

      setItems((prev) => {
        if (prev.some((x) => x.key === item.key)) return prev
        return [...prev, item]
      })
    }

    const removeItem = (key) => {
      setItems((prev) => prev.filter((x) => x.key !== key))
    }

    const clear = () => {
      setItems([])
    }

    return {
      items,
      count: items.length,
      addItem,
      removeItem,
      clear,
    }
  }, [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider')
  }
  return ctx
}
