import React, { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import heartIcon from '../assets/icons/heart.svg'
import leftIcon from '../assets/icons/left.svg'
import rightIcon from '../assets/icons/right.svg'
import starIcon from '../assets/icons/star.svg'

export default function BestSellers({ items = [] }) {
  const list = items.length ? items : [
    { id: 1, title: 'Honda CBR 150R', subtitle: 'Power & Performance', rating: 4, reviews: 98, price: '395,000', oldPrice: null, img: 'https://images.unsplash.com/photo-1518600506278-4e8ef466b810?auto=format&fit=crop&w=1000&q=80', badge: '-8%', badgeColor: 'var(--teal)' },
    { id: 2, title: 'Suzuki GSX-R750', subtitle: 'Street Racing Legend', rating: 4, reviews: 156, price: '1,250,000', oldPrice: '1,499,000', img: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1000&q=80', badge: 'Limited Stock', badgeColor: '#ff4961' },
    { id: 3, title: 'Kawasaki Ninja 300', subtitle: 'Born to Dominate', rating: 4, reviews: 87, price: '675,000', oldPrice: null, img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80', badge: 'Bestseller', badgeColor: '#ff8a00' },
    { id: 4, title: 'Royal Enfield Classic', subtitle: 'Heritage Ride', rating: 4, reviews: 64, price: '495,000', oldPrice: null, img: 'https://images.unsplash.com/photo-1525286116112-b59af11adad1?auto=format&fit=crop&w=1000&q=80', badge: 'New Arrival', badgeColor: '#06b6d4' },
    { id: 5, title: 'KTM Duke 390', subtitle: 'Agile Performance', rating: 4, reviews: 42, price: '585,000', oldPrice: null, img: 'https://images.unsplash.com/photo-1542367597-d28f8b4e9b4c?auto=format&fit=crop&w=1000&q=80', badge: null, badgeColor: null },
  ]

  const containerRef = useRef(null)
  const [page, setPage] = useState(0)
  const [pagesCount, setPagesCount] = useState(1)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => {
      const pages = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth))
      setPagesCount(pages)
      setPage(Math.round(el.scrollLeft / el.clientWidth) || 0)
    }
    update()
    const onScroll = () => setPage(Math.round(el.scrollLeft / el.clientWidth))
    window.addEventListener('resize', update)
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('resize', update)
      el.removeEventListener('scroll', onScroll)
    }
  }, [list.length])

  const next = () => {
    const el = containerRef.current
    if (!el) return
    el.scrollBy({ left: el.clientWidth, behavior: 'smooth' })
  }
  const prev = () => {
    const el = containerRef.current
    if (!el) return
    el.scrollBy({ left: -el.clientWidth, behavior: 'smooth' })
  }

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existingItem = cart.find(item => item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += 1
    } else {
      cart.push({
        id: product.id,
        name: product.title,
        price: product.price,
        oldPrice: product.oldPrice,
        image: product.img,
        brand: 'Premium',
        color: product.color || 'Black',
        quantity: 1
      })
    }
    
    localStorage.setItem('cart', JSON.stringify(cart))
    window.showCelebration(product.title)
    window.dispatchEvent(new Event('cartUpdated'))
  }

  return (
    <div className="best-sellers">
      <div className="section-top">
        {/* left/right arrows */}
        <button className="carousel-arrow left" onClick={prev} aria-label="Previous">
          <img src={leftIcon} alt="" />
        </button>
        <button className="carousel-arrow right" onClick={next} aria-label="Next">
          <img src={rightIcon} alt="" />
        </button>
      </div>

      <div className="carousel-wrap">
        <div className="carousel" ref={containerRef}>
          {list.map((p, i) => (
            <motion.article
              key={p.id}
              className="card"
              whileHover={{ y: -8 }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i }}
            >
              <div className="card-media">
                {p.badge && <span className="badge" style={{ background: p.badgeColor }}>{p.badge}</span>}
                <button className="heart-btn" aria-label="save">
                  <img src={heartIcon} alt="" />
                </button>
                <img src={p.img} alt={p.title} />
              </div>

              <div className="card-body">
                <h4>{p.title}</h4>
                <div className="subtitle">{p.subtitle}</div>

                <div className="rating">
                  <img src={starIcon} alt="" />
                  <img src={starIcon} alt="" />
                  <img src={starIcon} alt="" />
                  <img src={starIcon} alt="" />
                  <span className="reviews">({p.reviews})</span>
                </div>

                <div className="price-row">
                  <div className="price">৳ {p.price}</div>
                  {p.oldPrice && <div className="old-price">৳ {p.oldPrice}</div>}
                </div>
              </div>

              <div className="card-accent" aria-hidden />
              <button className="add-to-cart-btn" onClick={() => addToCart(p)}>
                <span>🛒</span> Add to Cart
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      <div className="carousel-dots">
        {Array.from({ length: pagesCount }).map((_, idx) => (
          <button
            key={idx}
            className={`dot ${idx === page ? 'active' : ''}`}
            onClick={() => {
              const el = containerRef.current
              if (!el) return
              el.scrollTo({ left: idx * el.clientWidth, behavior: 'smooth' })
            }}
            aria-label={`Go to page ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
