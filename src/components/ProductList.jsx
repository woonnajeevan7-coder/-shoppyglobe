import React from 'react'
import { useSelector } from 'react-redux'
import { useProducts } from '../hooks/useProducts'
import { selectSearchQuery } from '../store/searchSlice'
import ProductItem from './ProductItem'
import LoadingSpinner from './LoadingSpinner'
import '../styles/ProductList.css'

export default function ProductList() {
  const { products, loading, error } = useProducts()
  const searchQuery = useSelector(selectSearchQuery)

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  if (loading) return <LoadingSpinner />
  if (error) return (
    <div className="error-state">
      <p>⚠️ {error}</p>
      <p>Please try refreshing the page.</p>
    </div>
  )

  return (
    <section className="product-list-section">
      <div className="section-header">
        <h1 className="section-title">
          {searchQuery ? `Results for "${searchQuery}"` : 'New Arrivals'}
        </h1>
        <span className="product-count">{filtered.length} products</span>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>No products found for "<strong>{searchQuery}</strong>"</p>
        </div>
      ) : (
        <div className="product-grid">
          {filtered.map(product => (
            <ProductItem key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
