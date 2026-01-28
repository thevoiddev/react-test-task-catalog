import React from 'react'
import { Link } from 'react-router-dom'

import { useCart } from '../contexts/CartContext'

export default function CartPage() {
  const { items, removeItem } = useCart()

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Корзина</h1>

      {items.length === 0 ? (
        <div>
          <div style={{ marginBottom: 12 }}>Корзина пуста</div>
          <Link to="/products">Перейти в каталог</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
          {items.map((item) => (
            <div
              key={item.key}
              style={{
                border: '1px solid #ddd',
                borderRadius: 8,
                padding: 12,
                display: 'grid',
                gridTemplateColumns: '120px 1fr auto',
                gap: 12,
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: 8,
                  border: '1px solid #eee',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                }}
              >
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.productName}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                ) : (
                  <div style={{ color: '#888' }}>Нет фото</div>
                )}
              </div>

              <div>
                <div style={{ fontWeight: 600 }}>{item.productName}</div>
                <div>Цвет: {item.colorName}</div>
                <div>Размер: {item.sizeLabel}</div>
                <div>Цена: {item.price}</div>
              </div>

              <div>
                <button type="button" onClick={() => removeItem(item.key)}>
                  Удалить
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
