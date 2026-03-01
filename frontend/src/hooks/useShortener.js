import { useState } from 'react'
import { shortenUrl } from '../api/shortener'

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
  const [result, setResult]     = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError]       = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setResult(null)

    const trimmed = longUrl.trim()
    if (!trimmed) {
      setError('Please enter a URL.')
      return
    }
    if (!isValidUrl(trimmed)) {
      setError('Invalid URL. Make sure it starts with http:// or https://')
      return
    }

    setIsLoading(true)
    try {
      const data = await shortenUrl(trimmed)
      setResult(data)
      setLongUrl('')
    } catch (err) {
      if (err.response) {
        setError(err.response.data?.message || 'Server error. Please try again.')
      } else if (err.request) {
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
