require('dotenv').config()
const express = require('express')
const cors = require('cors')
const products = require('./routes/products')
const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

// Routes
app.use('/api/products', products)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' })
})

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`)
  console.log(`📦 API endpoint: http://localhost:${PORT}/api/products`)
})
