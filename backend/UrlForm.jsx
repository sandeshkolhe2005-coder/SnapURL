// components/UrlForm.jsx
// The form where users paste their long URL and click Shorten

import React from 'react'
import './UrlForm.css'

function UrlForm({ longUrl, setLongUrl, onSubmit, isLoading, error }) {
  return (
    <form className="url-form" onSubmit={onSubmit} noValidate>
      <div className="url-form__field-wrap">
        <label htmlFor="long-url" className="url-form__label">
          Paste your long URL
        </label>

        <div className="url-form__input-row">
          {/* URL Input */}
          <input
            id="long-url"
            type="url"
            className={`url-form__input ${error ? 'url-form__input--error' : ''}`}
            placeholder="https://example.com/very/long/url/that/needs/shortening"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
            disabled={isLoading}
            autoComplete="off"
            spellCheck="false"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="url-form__btn"
            disabled={isLoading}
            aria-label="Shorten URL"
          >
            {/* Show a spinner icon when loading, otherwise the label */}
            {isLoading ? (
              <span className="url-form__spinner" aria-hidden="true" />
            ) : (
              'Snip →'
            )}
          </button>
        </div>

        {/* Error message — only rendered when there's an error */}
        {error && (
          <p className="url-form__error" role="alert">
            ⚠ {error}
          </p>
        )}
      </div>
    </form>
  )
}

export default UrlForm
