import React from 'react'
import { useDispatch } from 'react-redux'
import { removeFromCart, increaseQty, decreaseQty } from '../store/cartSlice'
import '../styles/CartItem.css'

export default function CartItem({ item }) {
  const dispatch = useDispatch()

  return (
    <div className="cart-item">
      <img src={item.thumbnail} alt={item.title} className="cart-item-img" loading="lazy" />

      <div className="cart-item-details">
        <h3 className="cart-item-title">{item.title}</h3>
        <span className="cart-item-category">{item.category}</span>
        <p className="cart-item-price">${item.price.toFixed(2)} each</p>
      </div>

      <div className="cart-item-controls">
        <div className="qty-controls">
          <button
            className="qty-btn"
            onClick={() => dispatch(decreaseQty(item.id))}
            disabled={item.quantity <= 1}
          >−</button>
          <span className="qty-display">{item.quantity}</span>
          <button
            className="qty-btn"
            onClick={() => dispatch(increaseQty(item.id))}
          >+</button>
        </div>
        <p className="cart-item-subtotal">${(item.price * item.quantity).toFixed(2)}</p>
        <button
          className="remove-btn"
          onClick={() => dispatch(removeFromCart(item.id))}
        >Remove</button>
      </div>
    </div>
  )
}
