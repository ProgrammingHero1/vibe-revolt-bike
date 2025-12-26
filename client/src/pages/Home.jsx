import React, { useEffect, useState } from 'react'
import Hero from '../components/Hero'
import BestSellers from '../components/BestSellers'
import WhyChoose from '../components/WhyChoose'
import Stats from '../components/Stats'
import Newsletter from '../components/Newsletter'
import { motion } from 'framer-motion'

export default function Home() {
  const [products, setProducts] = useState(null)

  useEffect(() => {
    fetch('/api/products')
      .then((r) => r.json())
      .then((data) => setProducts(data))
      .catch(() => setProducts([]))
  }, [])

  return (
    <div className="home-page">
      <Hero />

      <motion.section initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
        <div className="container">
          <div className="section-header">
            <h2>Best Sellers This Month <span className="hot">🔥</span></h2>
            <a className="view-all" href="#">View All →</a>
          </div>
          {products === null ? (
            // simple skeleton fallback
            <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 8 }}>
              <div style={{ width: 240, height: 220, background: 'linear-gradient(90deg,#eee,#f7f7f7,#eee)', borderRadius: 12 }} />
              <div style={{ width: 240, height: 220, background: 'linear-gradient(90deg,#eee,#f7f7f7,#eee)', borderRadius: 12 }} />
              <div style={{ width: 240, height: 220, background: 'linear-gradient(90deg,#eee,#f7f7f7,#eee)', borderRadius: 12 }} />
            </div>
          ) : (
            <BestSellers items={products} />
          )}
        </div>
      </motion.section>

      <WhyChoose />
      <Stats />
      <Newsletter />
    </div>
  )
}
