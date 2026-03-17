import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { selectCartItems, selectCartTotal, clearCart } from '../store/cartSlice'
import '../styles/Checkout.css'

export default function Checkout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)

  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    address: '', city: '', zip: '',
    card: '', expiry: '', cvv: '',
  })
  const [errors, setErrors] = useState({})
  const [ordered, setOrdered] = useState(false)

  if (items.length === 0 && !ordered) {
    return (
      <div className="cart-empty">
        <div className="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <Link to="/" className="continue-btn">Go Shopping</Link>
      </div>
    )
  }

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.match(/^\S+@\S+\.\S+$/)) e.email = 'Valid email required'
    if (!form.address.trim()) e.address = 'Address is required'
    if (!form.city.trim()) e.city = 'City is required'
    if (!form.zip.match(/^\d{4,6}$/)) e.zip = 'Valid ZIP required'
    if (!form.card.match(/^\d{16}$/)) e.card = '16-digit card number required'
    if (!form.expiry.match(/^\d{2}\/\d{2}$/)) e.expiry = 'Format: MM/YY'
    if (!form.cvv.match(/^\d{3}$/)) e.cvv = '3-digit CVV required'
    return e
  }

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors(prev => ({ ...prev, [e.target.name]: '' }))
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length > 0) {
      setErrors(e2)
      return
    }
    setOrdered(true)
    dispatch(clearCart())
    setTimeout(() => navigate('/'), 2500)
  }

  if (ordered) {
    return (
      <div className="order-success">
        <div className="success-icon">✓</div>
        <h2>Order placed</h2>
        <p>Thank you, {form.name}! Your order has been confirmed.</p>
        <p className="redirect-note">Redirecting to home...</p>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <h1 className="checkout-title">Checkout</h1>
      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handlePlaceOrder} noValidate>
          <section className="form-section">
            <h2>Contact Information</h2>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>
              <div className="form-group">
                <label>Email</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@example.com" />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="+1 234 567 8900" />
            </div>
          </section>

          <section className="form-section">
            <h2>Shipping Address</h2>
            <div className="form-group">
              <label>Street Address</label>
              <input name="address" value={form.address} onChange={handleChange} placeholder="123 Main St" />
              {errors.address && <span className="form-error">{errors.address}</span>}
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>City</label>
                <input name="city" value={form.city} onChange={handleChange} placeholder="New York" />
                {errors.city && <span className="form-error">{errors.city}</span>}
              </div>
              <div className="form-group">
                <label>ZIP Code</label>
                <input name="zip" value={form.zip} onChange={handleChange} placeholder="10001" />
                {errors.zip && <span className="form-error">{errors.zip}</span>}
              </div>
            </div>
          </section>

          <section className="form-section">
            <h2>Payment Details</h2>
            <div className="form-group">
              <label>Card Number</label>
              <input name="card" value={form.card} onChange={handleChange} placeholder="1234567812345678" maxLength={16} />
              {errors.card && <span className="form-error">{errors.card}</span>}
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Expiry (MM/YY)</label>
                <input name="expiry" value={form.expiry} onChange={handleChange} placeholder="12/26" />
                {errors.expiry && <span className="form-error">{errors.expiry}</span>}
              </div>
              <div className="form-group">
                <label>CVV</label>
                <input name="cvv" value={form.cvv} onChange={handleChange} placeholder="123" maxLength={3} />
                {errors.cvv && <span className="form-error">{errors.cvv}</span>}
              </div>
            </div>
          </section>

          <button type="submit" className="place-order-btn">Place Order</button>
        </form>

        <aside className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-items">
            {items.map(item => (
              <div key={item.id} className="summary-item">
                <img src={item.thumbnail} alt={item.title} />
                <div>
                  <p className="summary-item-title">{item.title}</p>
                  <p className="summary-item-qty">Qty: {item.quantity}</p>
                </div>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-total-row">
            <span>Subtotal</span><span>${total.toFixed(2)}</span>
          </div>
          <div className="summary-total-row">
            <span>Shipping</span><span className="free-label">Free</span>
          </div>
          <div className="summary-grand-total">
            <span>Total</span><span>${total.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </div>
  )
}
