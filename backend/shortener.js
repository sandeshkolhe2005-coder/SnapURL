// api/shortener.js
// All API calls live here, making it easy to update endpoints in one place

import axios from 'axios'

// Read the backend URL from the .env file
// In Vite, environment variables must be prefixed with VITE_
const BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

// Create a pre-configured axios instance
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds before giving up
})

/**
 * Shorten a long URL
 * @param {string} longUrl - The URL to shorten
 * @returns {Promise<{ shortUrl: string, clicks: number }>}
 */
export async function shortenUrl(longUrl) {
  const response = await apiClient.post('/api/shorten', { longUrl })
  return response.data
}
