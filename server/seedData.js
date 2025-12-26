require('dotenv').config()
const { MongoClient } = require('mongodb')

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/revolt'

const bikeData = [
  // Road Bikes - Trek
  {
    name: 'Trek Domane SL 7 - Premium Endurance Road Bike',
    category: 'Road Bike',
    brand: 'Trek',
    price: 485000,
    oldPrice: 545000,
    rating: 5,
    reviews: 3421,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    discount: '10% OFF',
    color: 'Black',
    frameSize: 'M (52cm)',
    description: 'Comfortable endurance geometry with IsoSpeed technology',
    featured: true,
    createdAt: new Date('2024-01-15')
  },
  {
    name: 'Trek Emonda SLR 9 - Lightweight Climbing Bike',
    category: 'Road Bike',
    brand: 'Trek',
    price: 725000,
    oldPrice: null,
    rating: 5,
    reviews: 1876,
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80',
    discount: null,
    color: 'Red',
    frameSize: 'L (56cm)',
    description: 'Ultra-lightweight carbon frame for serious climbers',
    featured: true,
    createdAt: new Date('2024-01-20')
  },
  {
    name: 'Trek Madone SLR 7 - Aero Race Bike',
    category: 'Road Bike',
    brand: 'Trek',
    price: 595000,
    oldPrice: 665000,
    rating: 5,
    reviews: 2134,
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80',
    discount: '10% OFF',
    color: 'Blue',
    frameSize: 'M (52cm)',
    description: 'Aerodynamic design for maximum speed',
    featured: false,
    createdAt: new Date('2024-01-10')
  },

  // Road Bikes - Giant
  {
    name: 'Giant TCR Advanced Pro 2 - Lightweight Racing',
    category: 'Road Bike',
    brand: 'Giant',
    price: 295000,
    oldPrice: null,
    rating: 4,
    reviews: 2899,
    image: 'https://images.unsplash.com/photo-1571333250630-f0230c320b6d?auto=format&fit=crop&w=800&q=80',
    discount: null,
    color: 'Orange',
    frameSize: 'S (48cm)',
    description: 'Race-proven geometry with carbon frame',
    featured: true,
    createdAt: new Date('2024-02-01')
  },
  {
    name: 'Giant Propel Advanced 1 - Aero Road Bike',
    category: 'Road Bike',
    brand: 'Giant',
    price: 425000,
    oldPrice: 475000,
    rating: 5,
    reviews: 1543,
    image: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=800&q=80',
    discount: '10% OFF',
    color: 'Black',
    frameSize: 'L (56cm)',
    description: 'Wind tunnel tested aero frame',
    featured: false,
    createdAt: new Date('2024-01-25')
  },
  {
    name: 'Giant Defy Advanced 2 - Endurance Comfort',
    category: 'Road Bike',
    brand: 'Giant',
    price: 265000,
    oldPrice: null,
    rating: 4,
    reviews: 3210,
    image: 'https://images.unsplash.com/photo-1511994714008-b6fa89c51e27?auto=format&fit=crop&w=800&q=80',
    discount: null,
    color: 'White',
    frameSize: 'M (52cm)',
    description: 'Endurance geometry for all-day comfort',
    featured: false,
    createdAt: new Date('2024-02-05')
  },

  // Road Bikes - Specialized
  {
    name: 'Specialized Tarmac SL7 - Pro Racing Bike',
    category: 'Road Bike',
    brand: 'Specialized',
    price: 425000,
    oldPrice: 485000,
    rating: 5,
    reviews: 1134,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80',
    discount: '12% OFF',
    color: 'Black',
    frameSize: 'M (52cm)',
    description: 'Fastest race bike in the world',
    featured: true,
    createdAt: new Date('2024-01-18')
  },
  {
    name: 'Specialized Roubaix Comp - Smooth Ride Technology',
    category: 'Road Bike',
    brand: 'Specialized',
    price: 385000,
    oldPrice: null,
    rating: 5,
    reviews: 2567,
    image: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=800&q=80',
    discount: null,
    color: 'Blue',
    frameSize: 'L (56cm)',
    description: 'Future Shock suspension for smooth rides',
    featured: false,
    createdAt: new Date('2024-01-12')
  },

  // Mountain Bikes - Cannondale
  {
    name: 'Cannondale SuperSix EVO Carbon - Race Ready',
    category: 'Road Bike',
    brand: 'Cannondale',
    price: 340000,
    oldPrice: null,
    rating: 4,
    reviews: 4725,
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
    discount: null,
    color: 'Green',
    frameSize: 'S (48cm)',
    description: 'Balanced bike for racing and training',
    featured: true,
    createdAt: new Date('2024-02-10')
  },
  {
    name: 'Cannondale Scalpel Carbon 2 - XC MTB',
    category: 'Mountain Bike',
    brand: 'Cannondale',
    price: 425000,
    oldPrice: 475000,
    rating: 5,
    reviews: 1876,
    image: 'https://images.unsplash.com/photo-1542367597-d28f8b4e9b4c?auto=format&fit=crop&w=800&q=80',
    discount: '10% OFF',
    color: 'Orange',
    frameSize: 'M (52cm)',
    description: 'Lightweight cross-country race machine',
    featured: false,
    createdAt: new Date('2024-01-22')
  },

  // Mountain Bikes - Scott
  {
    name: 'Scott Addict RC 15 - Ultra Light Frame',
    category: 'Road Bike',
    brand: 'Scott',
    price: 275000,
    oldPrice: null,
    rating: 4,
    reviews: 4229,
    image: 'https://images.unsplash.com/photo-1525286116112-b59af11adad1?auto=format&fit=crop&w=800&q=80',
    discount: null,
    color: 'White',
    frameSize: 'XL (60cm)',
    description: 'Incredibly light carbon frame',
    featured: true,
    createdAt: new Date('2024-02-08')
  },
  {
    name: 'Scott Spark RC 900 - Full Suspension MTB',
    category: 'Mountain Bike',
    brand: 'Scott',
    price: 545000,
    oldPrice: 625000,
    rating: 5,
    reviews: 987,
    image: 'https://images.unsplash.com/photo-1515548210428-3b5be0109e7a?auto=format&fit=crop&w=800&q=80',
    discount: '12% OFF',
    color: 'Silver',
    frameSize: 'L (56cm)',
    description: 'TwinLoc suspension system for versatility',
    featured: false,
    createdAt: new Date('2024-01-28')
  },

  // Mountain Bikes - BMC
  {
    name: 'BMC Teammachine SLR01 - Race Edition',
    category: 'Mountain Bike',
    brand: 'BMC',
    price: 395000,
    oldPrice: 442000,
    rating: 4,
    reviews: 3134,
    image: 'https://images.unsplash.com/photo-1518600506278-4e8ef466b810?auto=format&fit=crop&w=800&q=80',
    discount: '10% OFF',
    color: 'Orange',
    frameSize: 'M (52cm)',
    description: 'Swiss engineering excellence',
    featured: true,
    createdAt: new Date('2024-01-30')
  },
  {
    name: 'BMC Fourstroke 01 LT - XC Trail Bike',
    category: 'Mountain Bike',
    brand: 'BMC',
    price: 485000,
    oldPrice: null,
    rating: 5,
    reviews: 1234,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
    discount: null,
    color: 'Red',
    frameSize: 'L (56cm)',
    description: 'Aggressive XC trail bike',
    featured: false,
    createdAt: new Date('2024-02-03')
  },

  // Hybrid Bikes - Fuji
  {
    name: 'Fuji Feather 2.1 Fixed Bike - Premium Carbon Frame',
    category: 'Road Bike',
    brand: 'Fuji',
    price: 385000,
    oldPrice: 425000,
    rating: 4,
    reviews: 4214,
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
    discount: '10% OFF',
    color: 'Orange',
    frameSize: 'S (48cm)',
    description: 'Classic fixed gear design',
    featured: true,
    createdAt: new Date('2024-01-05')
  },
  {
    name: 'Fuji Absolute 1.1 - Fitness Hybrid',
    category: 'Hybrid Bike',
    brand: 'Fuji',
    price: 225000,
    oldPrice: null,
    rating: 4,
    reviews: 2876,
    image: 'https://images.unsplash.com/photo-1517964106032-52f9b7d9f6d8?auto=format&fit=crop&w=800&q=80',
    discount: null,
    color: 'Black',
    frameSize: 'M (52cm)',
    description: 'Perfect for fitness and commuting',
    featured: false,
    createdAt: new Date('2024-02-12')
  },

  // Gravel Bikes
  {
    name: 'Trek Checkpoint ALR 5 - Gravel Adventure',
    category: 'Gravel',
    brand: 'Trek',
    price: 325000,
    oldPrice: 365000,
    rating: 5,
    reviews: 1543,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    discount: '10% OFF',
    color: 'Green',
    frameSize: 'L (56cm)',
    description: 'Built for gravel adventures',
    featured: false,
    createdAt: new Date('2024-01-08')
  },
  {
    name: 'Giant Revolt Advanced 2 - All-Road Performance',
    category: 'Gravel',
    brand: 'Giant',
    price: 295000,
    oldPrice: null,
    rating: 4,
    reviews: 2109,
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80',
    discount: null,
    color: 'Blue',
    frameSize: 'M (52cm)',
    description: 'Versatile gravel bike for any terrain',
    featured: false,
    createdAt: new Date('2024-02-15')
  },

  // Electric Bikes
  {
    name: 'Specialized Turbo Creo SL - E-Road Bike',
    category: 'Electric',
    brand: 'Specialized',
    price: 625000,
    oldPrice: 695000,
    rating: 5,
    reviews: 876,
    image: 'https://images.unsplash.com/photo-1571333250630-f0230c320b6d?auto=format&fit=crop&w=800&q=80',
    discount: '10% OFF',
    color: 'White',
    frameSize: 'L (56cm)',
    description: 'Lightweight e-bike with natural feel',
    featured: true,
    createdAt: new Date('2024-01-14')
  },
  {
    name: 'Cannondale Synapse Neo 2 - E-Endurance',
    category: 'Electric',
    brand: 'Cannondale',
    price: 545000,
    oldPrice: null,
    rating: 4,
    reviews: 1234,
    image: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=800&q=80',
    discount: null,
    color: 'Silver',
    frameSize: 'M (52cm)',
    description: 'Electric assist for longer rides',
    featured: false,
    createdAt: new Date('2024-02-18')
  },

  // More variety
  {
    name: 'BMC Roadmachine 02 - Endurance Road',
    category: 'Road Bike',
    brand: 'BMC',
    price: 365000,
    oldPrice: 425000,
    rating: 5,
    reviews: 1765,
    image: 'https://images.unsplash.com/photo-1511994714008-b6fa89c51e27?auto=format&fit=crop&w=800&q=80',
    discount: '14% OFF',
    color: 'Black',
    frameSize: 'S (48cm)',
    description: 'Smooth endurance bike',
    featured: false,
    createdAt: new Date('2024-01-26')
  },
  {
    name: 'Scott Scale RC 900 - Hardtail MTB',
    category: 'Mountain Bike',
    brand: 'Scott',
    price: 285000,
    oldPrice: null,
    rating: 4,
    reviews: 3456,
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
    discount: null,
    color: 'Red',
    frameSize: 'XL (60cm)',
    description: 'Lightweight hardtail for XC racing',
    featured: false,
    createdAt: new Date('2024-02-20')
  },
  {
    name: 'Trek FX 3 Disc - Urban Fitness Bike',
    category: 'Hybrid Bike',
    brand: 'Trek',
    price: 185000,
    oldPrice: null,
    rating: 4,
    reviews: 5432,
    image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80',
    discount: null,
    color: 'Blue',
    frameSize: 'M (52cm)',
    description: 'Perfect for city commuting',
    featured: false,
    createdAt: new Date('2024-02-22')
  },
  {
    name: 'Giant Fathom 29 2 - Trail Mountain Bike',
    category: 'Mountain Bike',
    brand: 'Giant',
    price: 245000,
    oldPrice: 285000,
    rating: 4,
    reviews: 2876,
    image: 'https://images.unsplash.com/photo-1542367597-d28f8b4e9b4c?auto=format&fit=crop&w=800&q=80',
    discount: '14% OFF',
    color: 'Green',
    frameSize: 'L (56cm)',
    description: '29er trail bike for all terrains',
    featured: false,
    createdAt: new Date('2024-02-25')
  },
  {
    name: 'Specialized Diverge Sport - Gravel Explorer',
    category: 'Gravel',
    brand: 'Specialized',
    price: 315000,
    oldPrice: null,
    rating: 5,
    reviews: 1987,
    image: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=800&q=80',
    discount: null,
    color: 'Orange',
    frameSize: 'M (52cm)',
    description: 'Adventure-ready gravel bike',
    featured: true,
    createdAt: new Date('2024-02-28')
  }
]

async function seedDatabase() {
  const client = new MongoClient(uri)
  
  try {
    await client.connect()
    console.log('Connected to MongoDB')
    
    const db = client.db()
    const collection = db.collection('products')
    
    // Clear existing data
    await collection.deleteMany({})
    console.log('Cleared existing products')
    
    // Insert new data
    const result = await collection.insertMany(bikeData)
    console.log(`Inserted ${result.insertedCount} products`)
    
    // Create indexes for better query performance
    await collection.createIndex({ price: 1 })
    await collection.createIndex({ brand: 1 })
    await collection.createIndex({ category: 1 })
    await collection.createIndex({ rating: -1 })
    await collection.createIndex({ featured: -1 })
    await collection.createIndex({ createdAt: -1 })
    console.log('Created indexes')
    
    console.log('\n✅ Database seeded successfully!')
    console.log(`Total products: ${bikeData.length}`)
    console.log('\nBreakdown by category:')
    console.log('- Road Bike:', bikeData.filter(b => b.category === 'Road Bike').length)
    console.log('- Mountain Bike:', bikeData.filter(b => b.category === 'Mountain Bike').length)
    console.log('- Hybrid Bike:', bikeData.filter(b => b.category === 'Hybrid Bike').length)
    console.log('- Gravel:', bikeData.filter(b => b.category === 'Gravel').length)
    console.log('- Electric:', bikeData.filter(b => b.category === 'Electric').length)
    
  } catch (error) {
    console.error('Error seeding database:', error)
  } finally {
    await client.close()
    console.log('\nDisconnected from MongoDB')
  }
}

seedDatabase()
