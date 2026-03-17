import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/cartSlice'
import { useProduct } from '../hooks/useProducts'
import LoadingSpinner from './LoadingSpinner'
import '../styles/ProductDetail.css'

export default function ProductDetail() {
  const { id } = useParams()
  const { product, loading, error } = useProduct(id)
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)
  const [activeImg, setActiveImg] = useState(0)

  if (loading) return <LoadingSpinner />
  if (error) return <div className="error-state">⚠️ {error}</div>
  if (!product) return null

  const handleAddToCart = () => {
    dispatch(addToCart(product))
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const images = product.images?.length ? product.images : [product.thumbnail]

  return (
    <div className="detail-page">
      <Link to="/" className="back-link">← Back to Shop</Link>

      <div className="detail-layout">
        <div className="detail-gallery">
          <div className="main-image-wrap">
            <img
              src={images[activeImg]}
              alt={product.title}
              className="main-image"
              loading="lazy"
            />
          </div>
          {images.length > 1 && (
            <div className="thumbnails">
              {images.map((img, i) => (
                <button
                  key={i}
                  className={`thumb-btn ${i === activeImg ? 'active' : ''}`}
                  onClick={() => setActiveImg(i)}
                >
                  <img src={img} alt={`view ${i + 1}`} loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h1 className="detail-title">{product.title}</h1>
          <div className="detail-rating">
            {'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}
            <span> {product.rating} / 5</span>
          </div>
          <p className="detail-description">{product.description}</p>

          <div className="detail-meta">
            <div className="meta-item">
              <span className="meta-label">Brand</span>
              <span>{product.brand || 'N/A'}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Stock</span>
              <span>{product.stock} units</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">SKU</span>
              <span>{product.sku || `SKU-${product.id}`}</span>
            </div>
          </div>

          <div className="detail-price-row">
            <span className="detail-price">${product.price.toFixed(2)}</span>
            {product.discountPercentage > 0 && (
              <span className="detail-discount">-{Math.round(product.discountPercentage)}% OFF</span>
            )}
          </div>

          <button
            className={`detail-add-btn ${added ? 'added' : ''}`}
            onClick={handleAddToCart}
          >
            {added ? '✓ Added to Cart!' : '+ Add to Cart'}
          </button>

          <Link to="/cart" className="view-cart-link">View Cart →</Link>
        </div>
      </div>
    </div>
  )
}
