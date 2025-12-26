const express = require('express')
const router = express.Router()
const { getClient } = require('../db')

// Sample fallback data
const getSampleProducts = () => [
  { _id: '1', name: 'Trek Domane SL 7 - Premium Endurance Road Bike', category: 'Road Bike', brand: 'Trek', price: 485000, oldPrice: 545000, rating: 5, reviews: 3421, image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80', discount: '10% OFF', color: 'Black', frameSize: 'M (52cm)' },
  { _id: '2', name: 'Giant TCR Advanced Pro 2 - Lightweight Racing', category: 'Road Bike', brand: 'Giant', price: 295000, oldPrice: null, rating: 4, reviews: 2899, image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80', discount: null, color: 'Orange', frameSize: 'S (48cm)' },
  { _id: '3', name: 'Specialized Tarmac SL7 - Pro Racing Bike', category: 'Road Bike', brand: 'Specialized', price: 425000, oldPrice: 485000, rating: 5, reviews: 1134, image: 'https://images.unsplash.com/photo-1571333250630-f0230c320b6d?auto=format&fit=crop&w=800&q=80', discount: '12% OFF', color: 'Black', frameSize: 'M (52cm)' },
  { _id: '4', name: 'Cannondale SuperSix EVO Carbon - Race Ready', category: 'Road Bike', brand: 'Cannondale', price: 340000, oldPrice: null, rating: 4, reviews: 4725, image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80', discount: null, color: 'Green', frameSize: 'S (48cm)' },
  { _id: '5', name: 'Scott Addict RC 15 - Ultra Light Frame', category: 'Road Bike', brand: 'Scott', price: 275000, oldPrice: null, rating: 4, reviews: 4229, image: 'https://images.unsplash.com/photo-1525286116112-b59af11adad1?auto=format&fit=crop&w=800&q=80', discount: null, color: 'White', frameSize: 'XL (60cm)' },
  { _id: '6', name: 'BMC Teammachine SLR01 - Race Edition', category: 'Mountain Bike', brand: 'BMC', price: 395000, oldPrice: 442000, rating: 4, reviews: 3134, image: 'https://images.unsplash.com/photo-1518600506278-4e8ef466b810?auto=format&fit=crop&w=800&q=80', discount: '10% OFF', color: 'Orange', frameSize: 'M (52cm)' },
  { _id: '7', name: 'Fuji Feather 2.1 Fixed Bike - Premium Carbon Frame', category: 'Road Bike', brand: 'Fuji', price: 385000, oldPrice: 425000, rating: 4, reviews: 4214, image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80', discount: '10% OFF', color: 'Orange', frameSize: 'S (48cm)' },
  { _id: '8', name: 'Trek Emonda SLR 9 - Lightweight Climbing Bike', category: 'Road Bike', brand: 'Trek', price: 725000, oldPrice: null, rating: 5, reviews: 1876, image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', discount: null, color: 'Red', frameSize: 'L (56cm)' },
  { _id: '9', name: 'Giant Propel Advanced 1 - Aero Road Bike', category: 'Road Bike', brand: 'Giant', price: 425000, oldPrice: 475000, rating: 5, reviews: 1543, image: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=800&q=80', discount: '10% OFF', color: 'Black', frameSize: 'L (56cm)' },
  { _id: '10', name: 'Scott Spark RC 900 - Full Suspension MTB', category: 'Mountain Bike', brand: 'Scott', price: 545000, oldPrice: 625000, rating: 5, reviews: 987, image: 'https://images.unsplash.com/photo-1515548210428-3b5be0109e7a?auto=format&fit=crop&w=800&q=80', discount: '12% OFF', color: 'Silver', frameSize: 'L (56cm)' },
  { _id: '11', name: 'Cannondale Scalpel Carbon 2 - XC MTB', category: 'Mountain Bike', brand: 'Cannondale', price: 425000, oldPrice: 475000, rating: 5, reviews: 1876, image: 'https://images.unsplash.com/photo-1542367597-d28f8b4e9b4c?auto=format&fit=crop&w=800&q=80', discount: '10% OFF', color: 'Orange', frameSize: 'M (52cm)' },
  { _id: '12', name: 'Giant Defy Advanced 2 - Endurance Comfort', category: 'Road Bike', brand: 'Giant', price: 265000, oldPrice: null, rating: 4, reviews: 3210, image: 'https://images.unsplash.com/photo-1511994714008-b6fa89c51e27?auto=format&fit=crop&w=800&q=80', discount: null, color: 'White', frameSize: 'M (52cm)' },
  { _id: '13', name: 'Specialized Roubaix Comp - Smooth Ride Technology', category: 'Road Bike', brand: 'Specialized', price: 385000, oldPrice: null, rating: 5, reviews: 2567, image: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=800&q=80', discount: null, color: 'Blue', frameSize: 'L (56cm)' },
  { _id: '14', name: 'Trek FX 3 Disc - Urban Fitness Bike', category: 'Hybrid Bike', brand: 'Trek', price: 185000, oldPrice: null, rating: 4, reviews: 5432, image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80', discount: null, color: 'Blue', frameSize: 'M (52cm)' },
  { _id: '15', name: 'Specialized Turbo Creo SL - E-Road Bike', category: 'Electric', brand: 'Specialized', price: 625000, oldPrice: 695000, rating: 5, reviews: 876, image: 'https://images.unsplash.com/photo-1571333250630-f0230c320b6d?auto=format&fit=crop&w=800&q=80', discount: '10% OFF', color: 'White', frameSize: 'L (56cm)' },
  { _id: '16', name: 'Trek Checkpoint ALR 5 - Gravel Adventure', category: 'Gravel', brand: 'Trek', price: 325000, oldPrice: 365000, rating: 5, reviews: 1543, image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80', discount: '10% OFF', color: 'Green', frameSize: 'L (56cm)' },
  { _id: '17', name: 'Giant Fathom 29 2 - Trail Mountain Bike', category: 'Mountain Bike', brand: 'Giant', price: 245000, oldPrice: 285000, rating: 4, reviews: 2876, image: 'https://images.unsplash.com/photo-1542367597-d28f8b4e9b4c?auto=format&fit=crop&w=800&q=80', discount: '14% OFF', color: 'Green', frameSize: 'L (56cm)' },
  { _id: '18', name: 'BMC Fourstroke 01 LT - XC Trail Bike', category: 'Mountain Bike', brand: 'BMC', price: 485000, oldPrice: null, rating: 5, reviews: 1234, image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80', discount: null, color: 'Red', frameSize: 'L (56cm)' },
]

// Get all products with filters, sorting, and pagination
router.get('/', async (req, res) => {
  const {
    page = 1,
    limit = 6,
    minPrice,
    maxPrice,
    brands,
    bikeTypes,
    frameSizes,
    colors,
    rating,
    sortBy = 'featured'
  } = req.query

  let allProducts = getSampleProducts()

  try {
    const client = await getClient()
    const col = client.db().collection('products')
    const dbProducts = await col.find({}).toArray()
    
    if (dbProducts && dbProducts.length > 0) {
      allProducts = dbProducts
      console.log(`Loaded ${dbProducts.length} products from database`)
    } else {
      console.log('Using sample data (database is empty)')
    }
  } catch (e) {
    console.log('Using sample data (database unavailable):', e.message)
  }

  // Apply filters
  let filtered = allProducts

  if (minPrice || maxPrice) {
    const min = parseInt(minPrice) || 0
    const max = parseInt(maxPrice) || Infinity
    filtered = filtered.filter(p => p.price >= min && p.price <= max)
  }

  if (brands) {
    const brandArray = Array.isArray(brands) ? brands : [brands]
    filtered = filtered.filter(p => brandArray.includes(p.brand))
  }

  if (bikeTypes) {
    const typeArray = Array.isArray(bikeTypes) ? bikeTypes : [bikeTypes]
    filtered = filtered.filter(p => typeArray.includes(p.category))
  }

  if (frameSizes) {
    const sizeArray = Array.isArray(frameSizes) ? frameSizes : [frameSizes]
    filtered = filtered.filter(p => sizeArray.includes(p.frameSize))
  }

  if (colors) {
    const colorArray = Array.isArray(colors) ? colors : [colors]
    filtered = filtered.filter(p => colorArray.includes(p.color))
  }

  if (rating) {
    filtered = filtered.filter(p => p.rating >= parseInt(rating))
  }

  // Apply sorting
  switch (sortBy) {
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price)
      break
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price)
      break
    case 'newest':
      filtered.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
      break
    case 'popular':
      filtered.sort((a, b) => b.reviews - a.reviews)
      break
    default:
      // featured - keep original order
      break
  }

  // Apply pagination
  const total = filtered.length
  const pages = Math.ceil(total / parseInt(limit))
  const skip = (parseInt(page) - 1) * parseInt(limit)
  const products = filtered.slice(skip, skip + parseInt(limit))

  res.json({
    products,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      total,
      pages
    }
  })
})

module.exports = router
