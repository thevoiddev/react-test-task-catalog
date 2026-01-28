import React, { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { useCart } from '../contexts/CartContext'
import { getProduct, getSizes } from '../services/api'

function buildCartKey(productId, colorId, sizeId) {
  return `${productId}-${colorId}-${sizeId}`
}

export default function ProductDetailsPage() {
  const params = useParams()
  const productId = Number(params.id)

  const { addItem, items } = useCart()

  const [product, setProduct] = useState(null)
  const [sizes, setSizes] = useState([])

  const [selectedColorId, setSelectedColorId] = useState(null)
  const [selectedSizeId, setSelectedSizeId] = useState(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  useEffect(() => {
    let active = true

    getProduct(productId)
      .then((data) => {
        if (!active) return
        setProduct(data)

        const firstColor = data?.colors?.[0]
        setSelectedColorId(firstColor?.id ?? null)
        setSelectedImageIndex(0)
        setSelectedSizeId(null)
      })
      .catch(() => {
        if (!active) return
        setProduct(null)
      })

    return () => {
      active = false
    }
  }, [productId])

  useEffect(() => {
    let active = true

    getSizes()
      .then((data) => {
        if (!active) return
        setSizes(Array.isArray(data) ? data : [])
      })
      .catch(() => {
        if (!active) return
        setSizes([])
      })

    return () => {
      active = false
    }
  }, [])

  const selectedColor = useMemo(() => {
    if (!product?.colors) return null
    return product.colors.find((c) => c.id === selectedColorId) ?? null
  }, [product, selectedColorId])

  const availableSizeIds = useMemo(() => {
    const ids = selectedColor?.sizes
    return Array.isArray(ids) ? ids : []
  }, [selectedColor])

  useEffect(() => {
    if (!selectedSizeId) return
    if (!availableSizeIds.includes(selectedSizeId)) {
      setSelectedSizeId(null)
    }
  }, [availableSizeIds, selectedSizeId])

  useEffect(() => {
    setSelectedImageIndex(0)
  }, [selectedColorId])

  const images = selectedColor?.images ?? []
  const activeImage = images[selectedImageIndex] ?? images[0] ?? null

  const cartKey =
    product && selectedColorId && selectedSizeId
      ? buildCartKey(product.id, selectedColorId, selectedSizeId)
      : null

  const alreadyInCart = cartKey ? items.some((x) => x.key === cartKey) : false

  const canAdd = Boolean(product && selectedColor && selectedSizeId)

  const handleAdd = () => {
    if (!product || !selectedColor || !selectedSizeId) return

    const size = sizes.find((s) => s.id === selectedSizeId)

    addItem({
      key: buildCartKey(product.id, selectedColor.id, selectedSizeId),
      productId: product.id,
      productName: product.name,
      colorId: selectedColor.id,
      colorName: selectedColor.name,
      sizeId: selectedSizeId,
      sizeLabel: size?.label ?? String(selectedSizeId),
      image: selectedColor.images?.[0] ?? null,
      price: selectedColor.price,
      description: selectedColor.description,
    })
  }

  if (!product) {
    return (
      <div>
        <div style={{ marginBottom: 12 }}>
          <Link to="/products">Назад к списку</Link>
        </div>
        <div>Товар не найден</div>
      </div>
    )
  }

  return (
    <div>
      <div style={{ marginBottom: 12 }}>
        <Link to="/products">Назад к списку</Link>
      </div>

      <h1 style={{ marginTop: 0 }}>{product.name}</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div>
          <div
            style={{
              border: '1px solid #ddd',
              borderRadius: 8,
              height: 360,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              marginBottom: 8,
            }}
          >
            {activeImage ? (
              <img
                src={activeImage}
                alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            ) : (
              <div style={{ color: '#888' }}>Нет изображения</div>
            )}
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              onClick={() => setSelectedImageIndex((x) => Math.max(0, x - 1))}
              disabled={selectedImageIndex <= 0}
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() =>
                setSelectedImageIndex((x) =>
                  Math.min(images.length - 1, x + 1)
                )
              }
              disabled={images.length === 0 || selectedImageIndex >= images.length - 1}
            >
              Next
            </button>
          </div>
        </div>

        <div>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: 600, marginBottom: 6 }}>Цена</div>
            <div>{selectedColor?.price ?? '—'}</div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: 600, marginBottom: 6 }}>Описание</div>
            <div>{selectedColor?.description ?? '—'}</div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: 600, marginBottom: 6 }}>Цвет</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {product.colors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedColorId(c.id)}
                  style={{
                    border: c.id === selectedColorId ? '2px solid #333' : '1px solid #ddd',
                    padding: '6px 10px',
                    borderRadius: 8,
                    background: 'white',
                    cursor: 'pointer',
                  }}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <div style={{ fontWeight: 600, marginBottom: 6 }}>Размер</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {sizes.map((s) => {
                const isAvailable = availableSizeIds.includes(s.id)
                const isSelected = selectedSizeId === s.id

                return (
                  <button
                    key={s.id}
                    type="button"
                    disabled={!isAvailable}
                    onClick={() => setSelectedSizeId(s.id)}
                    style={{
                      opacity: isAvailable ? 1 : 0.4,
                      cursor: isAvailable ? 'pointer' : 'not-allowed',
                      border: isSelected ? '2px solid #333' : '1px solid #ddd',
                      padding: '6px 10px',
                      borderRadius: 8,
                      background: 'white',
                    }}
                  >
                    {s.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <button type="button" onClick={handleAdd} disabled={!canAdd || alreadyInCart}>
              {alreadyInCart ? 'Уже в корзине' : 'Добавить в корзину'}
            </button>

            <Link to="/cart">Перейти в корзину</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
