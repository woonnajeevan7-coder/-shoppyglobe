import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/cartSlice'
import '../styles/ProductItem.css'

export default function ProductItem({ product }) {
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)

  const handleAddToCart = (e) => {
    e.preventDefault()
    dispatch(addToCart(product))
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const stars = Math.round(product.rating)

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image-wrap">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="product-image"
            loading="lazy"
          />
          <span className="product-badge">{product.category}</span>
          {product.discountPercentage > 10 && (
            <span className="discount-badge">-{Math.round(product.discountPercentage)}%</span>
          )}
        </div>
        <div className="product-info">
          <h3 className="product-title">{product.title}</h3>
          <div className="product-rating">
            {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
            <span className="rating-count">({product.stock})</span>
          </div>
          <p className="product-price">${product.price.toFixed(2)}</p>
        </div>
      </Link>
      <button
        className={`add-to-cart-btn ${added ? 'added' : ''}`}
        onClick={handleAddToCart}
      >
        {added ? '✓ Added!' : '+ Add to Cart'}
      </button>
    </article>
  )
}
