// src/server.js
// Entry point — creates the Express app and starts listening.

// Load .env variables FIRST, before anything else reads process.env
require('dotenv').config()

const express = require('express')
const cors    = require('cors')
const routes  = require('./routes')

const app  = express()
const PORT = process.env.PORT || 5000

// ---------------------------------------------------------------------------
// Middleware
// ---------------------------------------------------------------------------

// Allow the React frontend (running on a different port) to make requests
// In production, restrict this to your actual frontend domain:
//   app.use(cors({ origin: 'https://your-frontend.com' }))
app.use(cors())

// Parse incoming JSON request bodies
app.use(express.json())

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------
app.use('/', routes)

// ---------------------------------------------------------------------------
// Start server
// ---------------------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`✂  Snip backend running at http://localhost:${PORT}`)
  console.log(`   Shortening URLs → ${process.env.BASE_URL || `http://localhost:${PORT}`}/:code`)
})
