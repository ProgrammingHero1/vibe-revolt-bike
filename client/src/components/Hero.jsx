import React from 'react'
import { motion } from 'framer-motion'
import deliveryIcon from '../assets/icons/delivery.svg'
import warrantyIcon from '../assets/icons/warranty.svg'
import paymentIcon from '../assets/icons/payment.svg'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg-circle circle-yellow" />
      <div className="hero-bg-circle circle-mint" />
      <div className="hero-bg-circle circle-blue" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <motion.h1 initial={{ x: -32, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.08 }}>
            Ride Your Dream Bike in{' '}
            <span className="brand-gradient">Bangladesh</span>
          </motion.h1>
          
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.18 }}>
            Premium bikes delivered to your door. Join the Revolt.
          </motion.p>

          <motion.div className="hero-cta" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.26 }}>
            <button className="btn-primary">Shop Bikes</button>
            <button className="btn-outline">Browse Categories</button>
          </motion.div>

          <div className="hero-features">
            <div className="hero-feature">
              <img src={deliveryIcon} alt="" />
              <div>
                <div className="feature-title">Free Delivery</div>
                <div className="feature-desc">Across Bangladesh</div>
              </div>
            </div>
            <div className="hero-feature">
              <img src={warrantyIcon} alt="" />
              <div>
                <div className="feature-title">Warranty</div>
                <div className="feature-desc">Upto Coverage</div>
              </div>
            </div>
            <div className="hero-feature">
              <img src={paymentIcon} alt="" />
              <div>
                <div className="feature-title">Safe Payment</div>
                <div className="feature-desc">100% Protected</div>
              </div>
            </div>
          </div>
        </div>

        <motion.div className="hero-image-wrap"
          initial={{ opacity: 0, scale: 0.96, rotate: 8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 14 }}
        >
          <div className="hero-image-card">
            <img 
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80" 
              alt="Mountain biker" 
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
