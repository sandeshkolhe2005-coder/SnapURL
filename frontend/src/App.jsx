import React from 'react'
import { motion } from 'framer-motion'
import { Routes, Route, Navigate } from 'react-router-dom'
import AnimatedBackground from './components/AnimatedBackground'
import Navbar from './components/Navbar'
import AnimatedCard from './components/AnimatedCard'
import Header from './components/Header'
import UrlForm from './components/UrlForm'
import Result from './components/Result'
import FeatureHighlights from './components/FeatureHighlights'
import Footer from './components/Footer'
import { useShortener } from './hooks/useShortener'
import { useAuth } from './contexts/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'

function Protected({ children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  return children
}

function App() {
  const {
    longUrl,
    setLongUrl,
    result,
    isLoading,
    error,
    handleSubmit,
  } = useShortener()

  return (
    <div className="min-h-screen w-full bg-slate-900 overflow-hidden">
      <AnimatedBackground />
      <Navbar />

      <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 relative z-10">
        <Routes>
          <Route
            path="/login"
            element={<Login />}
          />
          <Route
            path="/register"
            element={<Register />}
          />
          <Route
            path="/"
            element={
              <Protected>
                <motion.div
                  className="max-w-7xl mx-auto"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex flex-col items-center justify-center min-h-[calc(100vh-150px)]">
                    <AnimatedCard>
                      <Header />
                      <div className="mb-8">
                        <UrlForm
                          longUrl={longUrl}
                          setLongUrl={setLongUrl}
                          onSubmit={handleSubmit}
                          isLoading={isLoading}
                          error={error}
                        />
                      </div>
                      {result && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4 }}
                        >
                          <div className="border-t border-white/10 pt-8">
                            <Result
                              shortUrl={result.shortUrl}
                              clicks={result.clicks}
                            />
                          </div>
                        </motion.div>
                      )}
                      <Footer />
                    </AnimatedCard>
                  </div>

                  <div className="mt-32">
                    <FeatureHighlights />
                  </div>
                </motion.div>
              </Protected>
            }
          />
        </Routes>
      </div>
    </div>
  )
}

export default App

