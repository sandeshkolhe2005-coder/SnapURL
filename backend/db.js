// src/db.js
// Async SQLite helper using sqlite3 + sqlite (light wrapper) instead of better-sqlite3.

const sqlite3 = require('sqlite3').verbose()
const { open } = require('sqlite')
const path = require('path')

// open returns a Promise that resolves to a database connection
let dbPromise = open({
  filename: path.join(__dirname, '..', 'urls.db'),
  driver: sqlite3.Database,
})

;(async () => {
  const db = await dbPromise
  // enable WAL for concurrency
  await db.exec('PRAGMA journal_mode = WAL')
  await db.exec(`
    CREATE TABLE IF NOT EXISTS urls (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      code      TEXT UNIQUE NOT NULL,
      long_url  TEXT NOT NULL,
      clicks    INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)

  // user table for authentication
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `)
})()

/**
 * Insert a new URL and return the full record.
 */
async function insertUrl(code, longUrl) {
  const db = await dbPromise
  const result = await db.run(
    'INSERT INTO urls (code, long_url) VALUES (?, ?)',
    code,
    longUrl
  )
  return db.get('SELECT * FROM urls WHERE id = ?', result.lastID)
}

async function findByCode(code) {
  const db = await dbPromise
  return db.get('SELECT * FROM urls WHERE code = ?', code)
}

async function findByLongUrl(longUrl) {
  const db = await dbPromise
  return db.get('SELECT * FROM urls WHERE long_url = ?', longUrl)
}

async function incrementClicks(code) {
  const db = await dbPromise
  await db.run('UPDATE urls SET clicks = clicks + 1 WHERE code = ?', code)
}

// --------- user helpers ------------------------------------------------------
async function createUser(username, passwordHash) {
  const db = await dbPromise
  await db.run(
    'INSERT INTO users (username, password_hash) VALUES (?, ?)',
    username,
    passwordHash
  )
  return db.get('SELECT id, username FROM users WHERE username = ?', username)
}

async function findUserByUsername(username) {
  const db = await dbPromise
  return db.get('SELECT * FROM users WHERE username = ?', username)
}

async function findUserById(id) {
  const db = await dbPromise
  return db.get('SELECT id, username FROM users WHERE id = ?', id)
}

module.exports = {
  insertUrl,
  findByCode,
  findByLongUrl,
  incrementClicks,
  createUser,
  findUserByUsername,
  findUserById,
}
