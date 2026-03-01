// App.jsx
// Root component — wires together all pieces and applies the page layout

import React from 'react'
import Header  from './components/Header'
import UrlForm from './components/UrlForm'
import Result  from './components/Result'
import Footer  from './components/Footer'
import { useShortener } from './hooks/useShortener'
import './styles/App.css'

function App() {
  // All state and logic lives in the custom hook — keep App clean
  const {
    longUrl,
    setLongUrl,
    result,
    isLoading,
    error,
    handleSubmit,
  } = useShortener()

  return (
    <div className="app">
      {/* Decorative diagonal stripe bar at top */}
      <div className="app__stripe" aria-hidden="true" />

      <main className="app__card">
        <Header />

        {/* URL input form */}
        <UrlForm
          longUrl={longUrl}
          setLongUrl={setLongUrl}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          error={error}
        />

        {/* Result panel — only shown after a successful response */}
        {result && (
          <Result
            shortUrl={result.shortUrl}
            clicks={result.clicks}
          />
        )}

        <Footer />
      </main>
    </div>
  )
}

export default App
