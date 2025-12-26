import React from 'react'
import { motion } from 'framer-motion'

export default function Stats() {
  const stats = [
    { id: 1, icon: '👥', value: '0+', label: 'Happy Customers', subtext: 'Satisfied bike owners' },
    { id: 2, icon: '🚴', value: '0+', label: 'Bikes Delivered', subtext: 'And counting' },
    { id: 3, icon: '⭐', value: '0.0/5', label: 'Average Rating', subtext: 'Based on 100+ reviews' },
    { id: 4, icon: '🎧', value: '0/7', label: 'Customer Support', subtext: 'Always here to help' }
  ]

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.id}
              className="stat-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-subtext">{stat.subtext}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
