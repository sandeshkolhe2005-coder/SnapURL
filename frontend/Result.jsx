// components/Result.jsx
// Displays the shortened URL, click count, and copy-to-clipboard button

import React, { useState } from 'react'
import './Result.css'

function Result({ shortUrl, clicks }) {
  // Track whether the URL has been copied so we can show feedback
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shortUrl)
      setCopied(true)
      // Reset "Copied!" label after 2 seconds
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback for browsers that don't support clipboard API
      const el = document.createElement('textarea')
      el.value = shortUrl
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="result" role="region" aria-label="Shortened URL result">
      {/* Header row */}
      <div className="result__header">
        <span className="result__badge">✓ Snipped</span>
        <span className="result__clicks">
          {/* Clicks badge */}
          <span className="result__clicks-icon" aria-hidden="true">↗</span>
          {clicks} click{clicks !== 1 ? 's' : ''}
        </span>
      </div>

      {/* URL row with copy button */}
      <div className="result__url-row">
        <a
          href={shortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="result__url"
        >
          {shortUrl}
        </a>

        <button
          className={`result__copy-btn ${copied ? 'result__copy-btn--copied' : ''}`}
          onClick={handleCopy}
          aria-label={copied ? 'Copied!' : 'Copy short URL'}
        >
          {copied ? '✓ Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  )
}

export default Result
