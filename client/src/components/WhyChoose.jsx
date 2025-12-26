import React from 'react'
import { motion } from 'framer-motion'

export default function WhyChoose() {
  const features = [
    {
      id: 1,
      icon: '🛡️',
      color: '#3b82f6',
      title: '100% Authentic Bikes',
      desc: 'Direct partnerships with top manufacturers. Every bike comes with full manufacturer warranty.'
    },
    {
      id: 2,
      icon: '🚚',
      color: '#f97316',
      title: 'Free Nationwide Delivery',
      desc: 'Get your bike delivered to your doorstep anywhere in Bangladesh completely free.'
    },
    {
      id: 3,
      icon: '🎧',
      color: '#10b981',
      title: 'Expert Guidance',
      desc: 'Our cycling experts help you choose the perfect bike for your needs. WhatsApp support available.'
    },
    {
      id: 4,
      icon: '🔄',
      color: '#06b6d4',
      title: '30 Day Returns',
      desc: 'Not satisfied? Return your bike within 30 days for a full refund. No questions asked.'
    },
    {
      id: 5,
      icon: '🚴',
      color: '#f59e0b',
      title: 'Test Rides Available',
      desc: 'Book a test ride at our showrooms. Experience the bike before you buy.'
    },
    {
      id: 6,
      icon: '💳',
      color: '#8b5cf6',
      title: 'Flexible Payment',
      desc: 'Easy EMI and installment options with 0% interest on select models.'
    },
    {
      id: 7,
      icon: '🔧',
      color: '#ef4444',
      title: 'Maintenance Support',
      desc: 'Free maintenance tips. We keep your bike running smoothly.'
    },
    {
      id: 8,
      icon: '👥',
      color: '#ec4899',
      title: 'Thriving Community',
      desc: 'Join our vibrant cycling community. Group rides, events, and more.'
    }
  ]

  return (
    <section className="why-choose">
      <div className="container">
        <div className="section-header-center">
          <h2>Why Choose Revolt Bikes?</h2>
          <p>Your trusted bike partner in Bangladesh</p>
        </div>

        <div className="why-grid">
          {features.map((item, i) => (
            <motion.div
              key={item.id}
              className="why-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="why-icon" style={{ background: `${item.color}20`, color: item.color }}>
                <span>{item.icon}</span>
              </div>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
