import React from 'react'
import { motion } from 'framer-motion'
import { Send } from 'lucide-react'
import './UrlForm.css'

function UrlForm({ longUrl, setLongUrl, onSubmit, isLoading, error }) {
  return (
    <motion.form
      className="space-y-6"
      onSubmit={onSubmit}
      noValidate
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      {/* Input Field */}
      <div className="relative">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          animate={{
            opacity: [0, 0.1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
        <input
          id="long-url"
          type="url"
          className={`url-form__input w-full px-6 py-4 rounded-full bg-white/10 border-2 border-white/20 text-white placeholder-white/40 text-lg focus:outline-none focus:border-blue-400 focus:bg-white/15 transition-all duration-300 ${
            error ? 'border-red-400/50 bg-red-400/5' : ''
          }`}
          placeholder="https://example.com/very/long/url"
          value={longUrl}
          onChange={(e) => setLongUrl(e.target.value)}
          disabled={isLoading}
          autoComplete="off"
          spellCheck="false"
        />
      </div>

      {/* Submit Button */}
      <div className="flex gap-4">
        <motion.button
          type="submit"
          className="flex-1 relative px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-full text-lg glow-button disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group"
          whileHover={{ scale: isLoading ? 1 : 1.02 }}
          whileTap={{ scale: isLoading ? 1 : 0.98 }}
          disabled={isLoading}
        >
          {/* Shine effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20"
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              repeatDelay: 2,
            }}
          />

          {/* Button content */}
          <div className="flex items-center justify-center gap-2 relative z-10">
            {isLoading ? (
              <>
                <motion.span
                  className="inline-block w-4 h-4 rounded-full border-2 border-white/30 border-t-white"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
                <span>Shortening...</span>
              </>
            ) : (
              <>
                <span>Snip it</span>
                <motion.div
                  animate={{ x: [0, 4, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  <Send className="w-5 h-5" />
                </motion.div>
              </>
            )}
          </div>
        </motion.button>
      </div>

      {/* Error message */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{
          opacity: error ? 1 : 0,
          y: error ? 0 : -10,
        }}
        transition={{ duration: 0.3 }}
      >
        {error && (
          <div className="px-6 py-4 rounded-lg bg-red-400/10 border border-red-400/30 flex items-center gap-3">
            <span className="text-xl">⚠️</span>
            <p className="text-red-200 text-sm">{error}</p>
          </div>
        )}
      </motion.div>
    </motion.form>
  )
}

export default UrlForm

