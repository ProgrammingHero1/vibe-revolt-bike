const { MongoClient } = require('mongodb')
const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/revolt'
let client

async function getClient() {
  if (client && client.topology && client.topology.isConnected()) return client
  client = new MongoClient(uri)
  await client.connect()
  return client
}

module.exports = { getClient }
