import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import heartIcon from '../assets/icons/heart.svg'

export default function AllBikes() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 6,
    total: 0,
    pages: 1
  })
  
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 1000000,
    brands: [],
    bikeTypes: [],
    frameSizes: [],
    colors: [],
    rating: 0
  })
  
  const [sortBy, setSortBy] = useState('featured')

  // Fetch products whenever filters, sort, or page changes
  useEffect(() => {
    fetchProducts()
  }, [filters, sortBy, pagination.page])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: pagination.page,
        limit: pagination.limit,
        sortBy: sortBy
      })

      if (filters.minPrice > 0) params.append('minPrice', filters.minPrice)
      if (filters.maxPrice < 1000000) params.append('maxPrice', filters.maxPrice)
      if (filters.brands.length) filters.brands.forEach(b => params.append('brands', b))
      if (filters.bikeTypes.length) filters.bikeTypes.forEach(t => params.append('bikeTypes', t))
      if (filters.frameSizes.length) filters.frameSizes.forEach(s => params.append('frameSizes', s))
      if (filters.colors.length) filters.colors.forEach(c => params.append('colors', c))
      if (filters.rating > 0) params.append('rating', filters.rating)

      const response = await fetch(`/api/products?${params.toString()}`)
      const data = await response.json()
      
      setProducts(data.products || [])
      setPagination(data.pagination || pagination)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const toggleFilter = (category, value) => {
    setFilters(prev => {
      const current = prev[category]
      if (current.includes(value)) {
        return { ...prev, [category]: current.filter(v => v !== value) }
      }
      return { ...prev, [category]: [...current, value] }
    })
    setPagination(prev => ({ ...prev, page: 1 })) // Reset to page 1 when filters change
  }

  const updatePriceRange = (min, max) => {
    setFilters(prev => ({ ...prev, minPrice: min, maxPrice: max }))
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const clearFilters = () => {
    setFilters({
      minPrice: 0,
      maxPrice: 1000000,
      brands: [],
      bikeTypes: [],
      frameSizes: [],
      colors: [],
      rating: 0
    })
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.pages) {
      setPagination(prev => ({ ...prev, page: newPage }))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSortChange = (newSort) => {
    setSortBy(newSort)
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>★</span>
    ))
  }

  const renderPageNumbers = () => {
    const pages = []
    const maxVisible = 5
    let start = Math.max(1, pagination.page - Math.floor(maxVisible / 2))
    let end = Math.min(pagination.pages, start + maxVisible - 1)

    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1)
    }

    for (let i = start; i <= end; i++) {
      pages.push(
        <button
          key={i}
          className={`page-btn ${i === pagination.page ? 'active' : ''}`}
          onClick={() => handlePageChange(i)}
        >
          {i}
        </button>
      )
    }

    return pages
  }

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    const existingItem = cart.find(item => item.id === product._id || item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += 1
    } else {
      cart.push({
        id: product._id || product.id,
        name: product.name,
        price: product.price,
        oldPrice: product.oldPrice,
        image: product.image,
        brand: product.brand,
        color: product.color,
        quantity: 1
      })
    }
    
    localStorage.setItem('cart', JSON.stringify(cart))
    
    // Show celebration overlay
    window.showCelebration(product.name)
    
    // Update cart badge
    window.dispatchEvent(new Event('cartUpdated'))
  }

  return (
    <div className="all-bikes-page">
      <div className="container">
        <div className="breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <span>All Bikes</span>
        </div>

        <div className="bikes-layout">
          {/* Filters Sidebar */}
          <aside className="filters-sidebar">
            <div className="filters-header">
              <h3>
                <span className="filter-icon">☰</span> Filters
              </h3>
              <button className="clear-all" onClick={clearFilters}>Clear All</button>
            </div>

            {/* Price Range */}
            <div className="filter-group">
              <h4>Price Range</h4>
              <div className="price-inputs">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={(e) => updatePriceRange(parseInt(e.target.value) || 0, filters.maxPrice)}
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={(e) => updatePriceRange(filters.minPrice, parseInt(e.target.value) || 1000000)}
                />
              </div>
              <input
                type="range"
                min="0"
                max="1000000"
                step="10000"
                value={filters.maxPrice}
                onChange={(e) => updatePriceRange(filters.minPrice, parseInt(e.target.value))}
                className="price-slider"
              />
            </div>

            {/* Brand */}
            <div className="filter-group">
              <h4>Brand</h4>
              <div className="filter-options">
                {['Trek', 'Giant', 'Specialized', 'Cannondale', 'Scott', 'BMC', 'Fuji'].map(brand => (
                  <label key={brand} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={filters.brands.includes(brand)}
                      onChange={() => toggleFilter('brands', brand)}
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Bike Type */}
            <div className="filter-group">
              <h4>Bike Type</h4>
              <div className="filter-options">
                {['Road Bike', 'Mountain Bike', 'Hybrid Bike', 'Electric', 'Gravel'].map(type => (
                  <label key={type} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={filters.bikeTypes.includes(type)}
                      onChange={() => toggleFilter('bikeTypes', type)}
                    />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Frame Size */}
            <div className="filter-group">
              <h4>Frame Size</h4>
              <div className="filter-options">
                {['S (48cm)', 'M (52cm)', 'L (56cm)', 'XL (60cm)'].map(size => (
                  <label key={size} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={filters.frameSizes.includes(size)}
                      onChange={() => toggleFilter('frameSizes', size)}
                    />
                    <span>{size}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Color */}
            <div className="filter-group">
              <h4>Color</h4>
              <div className="filter-options">
                {['Black', 'White', 'Red', 'Blue', 'Green', 'Silver', 'Orange'].map(color => (
                  <label key={color} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={filters.colors.includes(color)}
                      onChange={() => toggleFilter('colors', color)}
                    />
                    <span>{color}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Rating */}
            <div className="filter-group">
              <h4>Rating</h4>
              <div className="filter-options rating-options">
                {[5, 4, 3, 2].map(rating => (
                  <label key={rating} className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={filters.rating === rating}
                      onChange={() => setFilters(prev => ({ ...prev, rating: prev.rating === rating ? 0 : rating }))
                      }
                    />
                    <span className="stars-filter">
                      {renderStars(rating)} & Up
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="products-main">
            <div className="products-header">
              <div>
                <h1>All Bikes</h1>
                <p className="results-count">
                  Showing {products.length} of {pagination.total} products
                </p>
              </div>
              <select
                className="sort-dropdown"
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>

            {loading ? (
              <div className="loading-grid">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="skeleton-card" />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="no-products">
                <p>No products found matching your filters.</p>
                <button onClick={clearFilters} className="btn-primary">Clear Filters</button>
              </div>
            ) : (
              <div className="products-grid">
                {products.map((product, i) => (
                  <motion.article
                    key={product.id || product._id}
                    className="product-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ y: -4 }}
                  >
                    {product.discount && (
                      <span className="product-badge">{product.discount}</span>
                    )}
                    <button className="wishlist-btn" aria-label="Add to wishlist">
                      <img src={heartIcon} alt="" />
                    </button>

                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                    </div>

                    <div className="product-info">
                      <h3>{product.name}</h3>
                      <div className="product-rating">
                        {renderStars(product.rating)}
                        <span className="review-count">({product.reviews})</span>
                      </div>
                      <div className="product-pricing">
                        <span className="current-price">৳{product.price.toLocaleString()}</span>
                        {product.oldPrice && (
                          <span className="old-price">৳{product.oldPrice.toLocaleString()}</span>
                        )}
                      </div>
                      <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                        <span>🛒</span> Add to Cart
                      </button>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="pagination">
                <button
                  className="page-btn"
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={pagination.page === 1}
                >
                  Previous
                </button>
                {renderPageNumbers()}
                <button
                  className="page-btn"
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={pagination.page === pagination.pages}
                >
                  Next
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
