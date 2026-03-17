import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { selectCartCount } from '../store/cartSlice'
import { selectSearchQuery, setSearchQuery } from '../store/searchSlice'
import '../styles/Header.css'

export default function Header() {
  const cartCount = useSelector(selectCartCount)
  const searchQuery = useSelector(selectSearchQuery)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleSearch = (e) => {
    dispatch(setSearchQuery(e.target.value))
    navigate('/')
  }

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">
          <span className="logo-icon">✦</span>
          <span className="logo-text">ShoppyGlobe</span>
        </Link>

        <div className="search-wrap">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={handleSearch}
            className="search-input"
          />
        </div>

        <nav className="nav">
          <Link to="/" className="nav-link">Shop</Link>
          <Link to="/cart" className="nav-link cart-link">
            <span className="cart-icon">🛒</span>
            <span className="cart-label">Cart</span>
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </nav>
      </div>
    </header>
  )
}
