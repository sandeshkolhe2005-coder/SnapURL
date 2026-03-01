// hooks/useShortener.js
// Custom hook that handles all the state and logic for shortening URLs.
// Separating logic from UI keeps components clean and easy to test.

import { useState } from 'react'
import { shortenUrl } from '../api/shortener'

// Simple URL validation — checks for http:// or https:// prefix
function isValidUrl(url) {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
  } catch {
    return false
  }
}

export function useShortener() {
  const [longUrl, setLongUrl]   = useState('')
  const [result, setResult]     = useState(null)   // { shortUrl, clicks }
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError]       = useState('')

  // Called when the form is submitted
  async function handleSubmit(e) {
    e.preventDefault()

    // Clear any previous error/result
    setError('')
    setResult(null)

    // --- Client-side validation ---
    const trimmed = longUrl.trim()
    if (!trimmed) {
      setError('Please enter a URL.')
      return
    }
    if (!isValidUrl(trimmed)) {
      setError('Invalid URL. Make sure it starts with http:// or https://')
      return
    }

    // --- API call ---
    setIsLoading(true)
    try {
      const data = await shortenUrl(trimmed)
      setResult(data)
      setLongUrl('') // clear input on success
    } catch (err) {
      // Handle different error shapes from axios
      if (err.response) {
        // Server responded with a non-2xx status
        setError(err.response.data?.message || 'Server error. Please try again.')
      } else if (err.request) {
        // Request was sent but no response received
        setError('No response from server. Check your connection.')
      } else {
        setError('Something went wrong. Please try again.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return {
    longUrl,
    setLongUrl,
    result,
    isLoading,
    error,
    handleSubmit,
  }
}
