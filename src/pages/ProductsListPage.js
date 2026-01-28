import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { getProducts } from '../services/api'

export default function ProductsListPage() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    let active = true

    getProducts()
      .then((data) => {
        if (!active) return
        setProducts(Array.isArray(data) ? data : [])
      })
      .catch(() => {
        if (!active) return
        setProducts([])
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Список товаров</h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: 16,
        }}
      >
        {products.map((p) => {
          const firstColor = Array.isArray(p.colors) ? p.colors[0] : null
          const preview = firstColor?.images?.[0]

          return (
            <Link
              key={p.id}
              to={`/products/${p.id}`}
              style={{
                border: '1px solid #ddd',
                borderRadius: 8,
                padding: 12,
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: 8 }}>{p.name}</div>

              {preview ? (
                <img
                  src={preview}
                  alt={p.name}
                  style={{ width: '100%', height: 200, objectFit: 'contain' }}
                />
              ) : (
                <div
                  style={{
                    width: '100%',
                    height: 200,
                    background: '#f2f2f2',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#888',
                  }}
                >
                  Нет изображения
                </div>
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
