import React from 'react'
import { motion } from 'framer-motion'
import checkIcon from '../assets/icons/check.svg'

export default function FeaturesGrid() {
  const features = [
    { id: 1, title: '100% Authentic Bikes', desc: 'Direct partnerships with top brands.' },
    { id: 2, title: 'Free Nationwide Delivery', desc: 'Delivered to your doorstep anywhere in Bangladesh.' },
    { id: 3, title: 'Expert Guidance', desc: 'Choose the perfect bike for your needs.' },
    { id: 4, title: '30-Day Returns', desc: 'Return within 30 days for a full refund.' },
    { id: 5, title: 'Test Rides Available', desc: 'Book a free test ride at our showrooms.' },
    { id: 6, title: 'Flexible Payment', desc: 'EMI options available on select models.' }
  ]

  return (
    <div className="features-section">
      <motion.div 
        className="features-image"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <img 
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80" 
          alt="Premium bikes" 
        />
        <div className="image-badge">
          <div className="badge-content">
            <div className="badge-number">500+</div>
            <div className="badge-text">Premium Bikes</div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        className="features-list"
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h2>Why Choose Revolt?</h2>
        <p className="features-intro">
          We're committed to delivering the best biking experience with premium quality, 
          unmatched service, and a passion for two wheels.
        </p>

        <div className="features-items">
          {features.map((f, i) => (
            <motion.div 
              key={f.id} 
              className="feature-item"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * i }}
            >
              <div className="feature-check">
                <img src={checkIcon} alt="" />
              </div>
              <div className="feature-content">
                <h5>{f.title}</h5>
                <p>{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
