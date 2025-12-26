import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Checkout() {
  const navigate = useNavigate()
  const [cartItems, setCartItems] = useState([])
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    fullName: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    deliveryInstructions: '',
    deliveryMethod: 'standard',
    paymentMethod: 'cod'
  })

  useEffect(() => {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCartItems(JSON.parse(savedCart))
    } else {
      navigate('/cart')
    }
  }, [navigate])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const deliveryFee = formData.deliveryMethod === 'express' ? 200 : 0
  const total = subtotal + deliveryFee

  const handleSubmit = (e) => {
    e.preventDefault()
    // Validate form
    if (!formData.email || !formData.phone || !formData.fullName || !formData.addressLine1 || !formData.city) {
      alert('Please fill in all required fields')
      return
    }

    // Process order
    console.log('Order data:', { ...formData, items: cartItems, total })
    alert('Order placed successfully!')
    localStorage.removeItem('cart')
    navigate('/')
  }

  return (
    <div className="checkout-page">
      <div className="container">
        {/* Progress Steps */}
        <div className="checkout-steps">
          <div className="step completed">
            <div className="step-number">✓</div>
            <div className="step-label">Cart</div>
          </div>
          <div className="step active">
            <div className="step-number">2</div>
            <div className="step-label">Shipping</div>
          </div>
          <div className="step active">
            <div className="step-number">3</div>
            <div className="step-label">Payment</div>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <div className="step-label">Confirmation</div>
          </div>
        </div>

        <h1 className="checkout-title">Checkout</h1>
        <p className="checkout-subtitle">Complete your purchase by filling out the information below</p>

        <form onSubmit={handleSubmit} className="checkout-layout">
          {/* Left Column - Form */}
          <div className="checkout-form">
            {/* Contact Information */}
            <section className="form-section">
              <h2>
                <span className="section-icon">📧</span>
                Contact Information
              </h2>

              <div className="form-group">
                <label>Email or Phone Number *</label>
                <input
                  type="text"
                  name="email"
                  placeholder="example@email.com or +880 1XXX-XXXXXX"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
                <div className="form-note">Have an account? <a href="#">Log in</a></div>
              </div>
            </section>

            {/* Delivery Address */}
            <section className="form-section">
              <h2>
                <span className="section-icon">📍</span>
                Delivery Address
              </h2>

              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+880 1XXX-XXXXXX"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Address Line 1 *</label>
                <input
                  type="text"
                  name="addressLine1"
                  placeholder="House/Flat number, Street name"
                  value={formData.addressLine1}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Address Line 2 (Optional)</label>
                <input
                  type="text"
                  name="addressLine2"
                  placeholder="Apartment, suite, etc."
                  value={formData.addressLine2}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>City/District *</label>
                  <select name="city" value={formData.city} onChange={handleInputChange} required>
                    <option value="">Select city</option>
                    <option value="Dhaka">Dhaka</option>
                    <option value="Chittagong">Chittagong</option>
                    <option value="Sylhet">Sylhet</option>
                    <option value="Rajshahi">Rajshahi</option>
                    <option value="Khulna">Khulna</option>
                    <option value="Barisal">Barisal</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Area/State *</label>
                  <input
                    type="text"
                    name="state"
                    placeholder="Select area"
                    value={formData.state}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Postal Code *</label>
                <input
                  type="text"
                  name="postalCode"
                  placeholder="1200"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Delivery Instructions (Optional)</label>
                <textarea
                  name="deliveryInstructions"
                  placeholder="Any specific instructions for delivery..."
                  value={formData.deliveryInstructions}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>

              <div className="form-note">
                ✅ These will be used as your billing address by default.
              </div>
            </section>

            {/* Delivery Method */}
            <section className="form-section">
              <h2>
                <span className="section-icon">🚚</span>
                Delivery Method
              </h2>

              <div className="delivery-options">
                <label className={`delivery-option ${formData.deliveryMethod === 'standard' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="standard"
                    checked={formData.deliveryMethod === 'standard'}
                    onChange={handleInputChange}
                  />
                  <div className="delivery-info">
                    <div className="delivery-name">Standard Delivery</div>
                    <div className="delivery-time">3-5 business days</div>
                  </div>
                  <div className="delivery-price">FREE</div>
                </label>

                <label className={`delivery-option ${formData.deliveryMethod === 'express' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="express"
                    checked={formData.deliveryMethod === 'express'}
                    onChange={handleInputChange}
                  />
                  <div className="delivery-info">
                    <div className="delivery-name">Express Delivery</div>
                    <div className="delivery-time">1-2 business days</div>
                  </div>
                  <div className="delivery-price">৳200</div>
                </label>

                <label className={`delivery-option ${formData.deliveryMethod === 'pickup' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="pickup"
                    checked={formData.deliveryMethod === 'pickup'}
                    onChange={handleInputChange}
                  />
                  <div className="delivery-info">
                    <div className="delivery-name">Store Pickup</div>
                    <div className="delivery-time">Pickup from our store</div>
                  </div>
                  <div className="delivery-price">FREE</div>
                </label>
              </div>
            </section>

            {/* Payment Method */}
            <section className="form-section">
              <h2>
                <span className="section-icon">💳</span>
                Payment Method
              </h2>

              <div className="payment-options">
                <label className={`payment-option ${formData.paymentMethod === 'cod' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleInputChange}
                  />
                  <div className="payment-icon">💵</div>
                  <div className="payment-info">
                    <div className="payment-name">Cash on Delivery</div>
                    <div className="payment-desc">Pay when you receive your order</div>
                  </div>
                </label>

                <label className={`payment-option ${formData.paymentMethod === 'bkash' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bkash"
                    checked={formData.paymentMethod === 'bkash'}
                    onChange={handleInputChange}
                  />
                  <div className="payment-icon">📱</div>
                  <div className="payment-info">
                    <div className="payment-name">bKash</div>
                    <div className="payment-desc">Pay via bKash mobile wallet</div>
                  </div>
                </label>

                <label className={`payment-option ${formData.paymentMethod === 'nagad' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="nagad"
                    checked={formData.paymentMethod === 'nagad'}
                    onChange={handleInputChange}
                  />
                  <div className="payment-icon">🟧</div>
                  <div className="payment-info">
                    <div className="payment-name">Nagad</div>
                    <div className="payment-desc">Pay via Nagad mobile wallet</div>
                  </div>
                </label>

                <label className={`payment-option ${formData.paymentMethod === 'card' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === 'card'}
                    onChange={handleInputChange}
                  />
                  <div className="payment-icon">💳</div>
                  <div className="payment-info">
                    <div className="payment-name">Credit/Debit Card</div>
                    <div className="payment-desc">Visa, Mastercard accepted</div>
                  </div>
                </label>

                <label className={`payment-option ${formData.paymentMethod === 'bank' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank"
                    checked={formData.paymentMethod === 'bank'}
                    onChange={handleInputChange}
                  />
                  <div className="payment-icon">🏦</div>
                  <div className="payment-info">
                    <div className="payment-name">Bank Transfer</div>
                    <div className="payment-desc">Direct bank transfer</div>
                  </div>
                </label>
              </div>
            </section>

            <button type="submit" className="place-order-btn">
              Place Order · ৳{total.toLocaleString()}
            </button>
          </div>

          {/* Right Column - Order Summary */}
          <aside className="checkout-summary">
            <h2>Order Summary</h2>

            <div className="summary-items">
              {cartItems.map((item) => (
                <div key={item.id} className="summary-item">
                  <div className="summary-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="summary-item-info">
                    <h4>{item.name}</h4>
                    <div className="summary-item-price">৳{item.price.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="promo-section">
              <label>Promo Code</label>
              <div className="promo-input">
                <input type="text" placeholder="Enter code" />
                <button type="button">Apply</button>
              </div>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>৳{subtotal.toLocaleString()}</span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span className={deliveryFee === 0 ? 'free-badge' : ''}>
                {deliveryFee === 0 ? 'FREE' : `৳${deliveryFee}`}
              </span>
            </div>

            <div className="summary-total">
              <span>Total (BDT)</span>
              <span>৳{total.toLocaleString()}</span>
            </div>

            <div className="security-badges">
              <div className="security-item">
                <span>🔒</span>
                <div>
                  <div>Secure Checkout</div>
                  <div className="security-desc">SSL encrypted</div>
                </div>
              </div>
              <div className="security-item">
                <span>📦</span>
                <div>
                  <div>Free Shipping</div>
                  <div className="security-desc">All over Bangladesh</div>
                </div>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  )
}
