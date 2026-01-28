import React from 'react'
import { Link, Outlet } from 'react-router-dom'

import { useCart } from '../contexts/CartContext'

export default function Layout() {
  const { count } = useCart()

  return (
    <div style={{ padding: 16, maxWidth: 1000, margin: '0 auto' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 16,
        }}
      >
        <Link to="/products" style={{ textDecoration: 'none' }}>
          Каталог
        </Link>

        <Link to="/cart" style={{ textDecoration: 'none' }}>
          Корзина ({count})
        </Link>
      </div>

      <Outlet />
    </div>
  )
}
