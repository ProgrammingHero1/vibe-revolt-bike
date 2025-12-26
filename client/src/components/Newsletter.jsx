import React from 'react'
import { motion } from 'framer-motion'

export default function Newsletter() {
  return (
    <section className="newsletter-section">
      <div className="container">
        <motion.div 
          className="newsletter-box"
          initial={{ scale: 0.98, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="newsletter-icon">📧</div>
          <h3>Get 10% Off Your First Order</h3>
          <p>Join 10,000+ cyclists getting exclusive deals, riding tips, and new arrivals</p>
          
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email address" />
            <button className="btn-subscribe">Subscribe</button>
          </div>

          <div className="newsletter-trust">
            <span>✓ No spam</span>
            <span>✓ Exclusive deals</span>
            <span>✓ Expert tips</span>
          </div>

          <div className="newsletter-disclaimer">
            By signing up, you agree to our Terms & Conditions
          </div>
        </motion.div>
      </div>
    </section>
  )
}
