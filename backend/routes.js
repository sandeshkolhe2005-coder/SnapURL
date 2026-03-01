// src/routes.js
// All Express route handlers live here, keeping server.js clean.

const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { customAlphabet } = require('nanoid')
const {
  insertUrl,
  findByCode,
  findByLongUrl,
  incrementClicks,
  createUser,
  findUserByUsername,
} = require('./db')

const router = express.Router()

// Read config from environment variables
const BASE_URL = process.env.BASE_URL || 'http://localhost:5000'
const CODE_LENGTH = parseInt(process.env.SHORT_CODE_LENGTH || '7', 10)
const JWT_SECRET = process.env.JWT_SECRET || 'replace-this-with-a-real-secret'
const JWT_EXPIRES_IN = '7d' // one week

// ----- authentication helpers ------------------------------------------------
async function authenticate(req, res, next) {
  const auth = req.get('authorization') || ''
  if (!auth.startsWith('Bearer ')) return res.status(401).json({ error: 'Missing token' })

  const token = auth.slice(7)
  try {
    const payload = jwt.verify(token, JWT_SECRET)
    req.user = { id: payload.id, username: payload.username }
    next()
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' })
  }
}

// register
router.post('/api/register', async (req, res) => {
  const { username, password } = req.body
  if (!username || !password) {
    return res.status(400).json({ error: 'username and password required' })
  }
  const existing = await findUserByUsername(username)
  if (existing) {
    return res.status(409).json({ error: 'username already taken' })
  }
  const hash = await bcrypt.hash(password, 12)
  const user = await createUser(username, hash)
  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  })
  res.status(201).json({ token, username: user.username })
})

// login
router.post('/api/login', async (req, res) => {
  const { username, password } = req.body
  if (!username || !password) {
    return res.status(400).json({ error: 'username and password required' })
  }
  const user = await findUserByUsername(username)
  if (!user) {
    return res.status(401).json({ error: 'invalid credentials' })
  }
  const match = await bcrypt.compare(password, user.password_hash)
  if (!match) {
    return res.status(401).json({ error: 'invalid credentials' })
  }
  const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, {
    expiresIn: JWT_EXPIRES_IN,
  })
  res.json({ token, username: user.username })
})


// nanoid generates a random URL-safe string of the given length
// We use a custom alphabet without ambiguous characters (0, O, l, I)
const generateCode = customAlphabet(
  'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789',
  CODE_LENGTH
)

// ---------------------------------------------------------------------------
// POST /api/shorten (authenticated)
// Body: { longUrl: string }
// Response: { shortUrl: string, clicks: number }
// ---------------------------------------------------------------------------
router.post('/api/shorten', authenticate, async (req, res) => {
  const { longUrl } = req.body

  // --- Validate input ---
  if (!longUrl || typeof longUrl !== 'string') {
    return res.status(400).json({ message: 'longUrl is required.' })
  }

  // Validate that it's an actual URL
  let parsed
  try {
    parsed = new URL(longUrl)
  } catch {
    return res.status(400).json({ message: 'Invalid URL. Must start with http:// or https://' })
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return res.status(400).json({ message: 'Only http and https URLs are supported.' })
  }

  // --- Check if we already have a short URL for this long URL ---
  // Avoids creating duplicates for the same destination
  const existing = await findByLongUrl(longUrl)
  if (existing) {
    return res.json({
      shortUrl: `${req.protocol}://${req.get('host')}/${existing.code}`,
      clicks: existing.clicks,
    })
  }

  // --- Generate a unique short code ---
  let code
  let attempts = 0
  do {
    code = generateCode()
    attempts++
    // Safety valve — extremely unlikely to loop but good practice
    if (attempts > 10) {
      return res.status(500).json({ message: 'Could not generate a unique code. Try again.' })
    }
  } while (await findByCode(code)) // keep trying if code already exists (collision)

  // --- Save to database ---
  const record = await insertUrl(code, longUrl)

  return res.status(201).json({
    shortUrl: `${req.protocol}://${req.get('host')}/${record.code}`,
    clicks: record.clicks,
  })
})

// ---------------------------------------------------------------------------
// GET /:code
// Redirects to the original long URL and increments click count
// ---------------------------------------------------------------------------
router.get('/:code', async (req, res) => {
  const { code } = req.params

  const record = await findByCode(code)

  if (!record) {
    // Return a simple 404 page
    return res.status(404).send(`
      <html>
        <body style="font-family:sans-serif;text-align:center;padding:60px">
          <h2>404 — Short URL not found</h2>
          <p>The link <strong>/${code}</strong> doesn't exist.</p>
        </body>
      </html>
    `)
  }

  // Count the click, then redirect
  await incrementClicks(code)
  return res.redirect(301, record.long_url)
})

module.exports = router
