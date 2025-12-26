import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Cart() {
  const navigate = useNavigate()
  const [cartItems, setCartItems] = useState([])
  const [promoCode, setPromoCode] = useState('')

  useEffect(() => {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      setCartItems(JSON.parse(savedCart))
    }
  }, [])

  const updateCart = (newCart) => {
    setCartItems(newCart)
    localStorage.setItem('cart', JSON.stringify(newCart))
  }

  const updateQuantity = (itemId, delta) => {
    const newCart = cartItems.map(item => {
      if (item.id === itemId) {
        const newQty = Math.max(1, item.quantity + delta)
        return { ...item, quantity: newQty }
      }
      return item
    })
    updateCart(newCart)
  }

  const removeItem = (itemId) => {
    const newCart = cartItems.filter(item => item.id !== itemId)
    updateCart(newCart)
  }

  const applyPromoCode = () => {
    // Promo code logic here
    alert('Promo code functionality coming soon!')
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = 0 // Free shipping
  const total = subtotal + shipping

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!')
      return
    }
    navigate('/checkout')
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add some bikes to get started!</p>
            <Link to="/bikes" className="btn-primary">Browse Bikes</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="container">
        {/* Progress Steps */}
        <div className="checkout-steps">
          <div className="step active">
            <div className="step-number">1</div>
            <div className="step-label">Cart</div>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <div className="step-label">Shipping</div>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <div className="step-label">Payment</div>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <div className="step-label">Confirmation</div>
          </div>
        </div>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items-section">
            <h1>Shopping Cart ({cartItems.length} items)</h1>

            <div className="cart-items">
              {cartItems.map((item) => (
                <motion.div
                  key={item.id}
                  className="cart-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <button className="remove-item" onClick={() => removeItem(item.id)}>✕</button>
                  
                  <div className="item-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="item-details">
                    <div className="item-brand">{item.brand}</div>
                    <h3>{item.name}</h3>
                    <div className="item-specs">
                      <span>Size: {item.size || 'M'}</span>
                      <span>Color: {item.color}</span>
                    </div>
                  </div>

                  <div className="item-quantity">
                    <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>

                  <div className="item-pricing">
                    {item.oldPrice && (
                      <div className="old-price">৳{(item.oldPrice * item.quantity).toLocaleString()}</div>
                    )}
                    <div className="item-price">৳{(item.price * item.quantity).toLocaleString()}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* You May Also Like */}
            <div className="related-products">
              <h2>You May Also Like</h2>
              <div className="related-grid">
                {[
                  { name: 'Scott Mountain Trail Pro MTB', price: 245000, image: 'https://images.unsplash.com/photo-1511994714008-b6fa89c51e27?auto=format&fit=crop&w=400&q=80', rating: 4, reviews: 89 },
                  { name: 'Cannondale Gravel Adventure X', price: 325000, oldPrice: 385000, image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=400&q=80', rating: 4, reviews: 134 },
                  { name: 'Specialized E-Bike City Commuter', price: 425000, image: 'https://images.unsplash.com/photo-1571333250630-f0230c320b6d?auto=format&fit=crop&w=400&q=80', rating: 5, reviews: 203 },
                  { name: 'BMC Hybrid Urban Rider', price: 195000, image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=400&q=80', rating: 4, reviews: 115 }
                ].map((product, i) => (
                  <div key={i} className="related-card">
                    <div className="related-image">
                      <img src={product.image} alt={product.name} />
                    </div>
                    <h4>{product.name}</h4>
                    <div className="related-rating">
                      {'★'.repeat(product.rating)}
                      <span>({product.reviews})</span>
                    </div>
                    <div className="related-price">
                      <span>৳{product.price.toLocaleString()}</span>
                      {product.oldPrice && <s>৳{product.oldPrice.toLocaleString()}</s>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <aside className="order-summary">
            <h2>Order Summary</h2>

            <div className="promo-section">
              <label>Promo Code</label>
              <div className="promo-input">
                <input
                  type="text"
                  placeholder="Enter code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <button onClick={applyPromoCode}>Apply</button>
              </div>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>৳{subtotal.toLocaleString()}</span>
            </div>

            <div className="summary-row shipping-row">
              <span>
                <span className="shipping-icon">📦</span> Shipping
              </span>
              <span className="free-badge">FREE</span>
            </div>

            <div className="summary-note">
              We qualify for free shipping!
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span>৳{total.toLocaleString()}</span>
            </div>

            <button className="checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>

            <button className="continue-shopping" onClick={() => navigate('/bikes')}>
              Continue Shopping
            </button>

            <div className="payment-methods">
              <div className="payment-title">Accepted Payment Methods</div>
              <div className="payment-icons">
                <span className="payment-badge">bKash</span>
                <span className="payment-badge">Nagad</span>
                <span className="payment-badge">SSL</span>
                <span className="payment-badge">Mastercard</span>
              </div>
            </div>

            <div className="security-note">
              <span>🔒</span> Secure checkout with SSL encryption
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
