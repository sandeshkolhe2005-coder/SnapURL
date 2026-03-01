import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, ExternalLink } from 'lucide-react'
import './Result.css'

function Result({ shortUrl, clicks }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      console.error('Failed to copy')
    }
  }

  return (
    <motion.div
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Success indicator */}
      <div className="text-center">
        <motion.div
          className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 mb-3"
          animate={{ scale: [0.8, 1.1, 1] }}
          transition={{ duration: 0.5 }}
        >
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            ✓
          </motion.span>
        </motion.div>
        <p className="text-white/70 font-medium">Your link is ready!</p>
      </div>

      {/* Short URL card */}
      <motion.div
        className="p-6 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-white/20 backdrop-blur-sm"
        whileHover={{ scale: 1.02 }}
      >
        <p className="text-white/50 text-sm mb-3">Short URL</p>
        <div className="flex items-center gap-3">
          <a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 text-blue-300 hover:text-blue-200 font-mono text-lg break-all transition-colors"
          >
            {shortUrl}
          </a>
          <motion.a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-white/10 transition-colors flex-shrink-0"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ExternalLink className="w-5 h-5 text-white/70" />
          </motion.a>
        </div>
      </motion.div>

      {/* Copy button */}
      <motion.button
        onClick={handleCopy}
        className="w-full px-6 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white font-medium transition-all duration-300 flex items-center justify-center gap-2"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        animate={{
          backgroundColor: copied ? 'rgba(34, 197, 94, 0.15)' : 'rgba(255, 255, 255, 0.1)',
        }}
      >
        <motion.div
          animate={{ scale: copied ? [1, 1.2, 1] : 1 }}
          transition={{ duration: 0.3 }}
        >
          {copied ? (
            <Check className="w-5 h-5 text-green-400" />
          ) : (
            <Copy className="w-5 h-5" />
          )}
        </motion.div>
        {copied ? 'Copied!' : 'Copy Link'}
      </motion.button>

      {/* Stats */}
      <motion.div
        className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="text-center">
          <p className="text-white/50 text-sm mb-2">Clicks</p>
          <motion.p
            className="text-3xl font-bold gradient-text"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.5 }}
          >
            {clicks}
          </motion.p>
        </div>
        <div className="text-center">
          <p className="text-white/50 text-sm mb-2">Status</p>
          <motion.div
            className="flex items-center justify-center gap-2"
            animate={{ opacity: [1, 0.7, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <span className="text-green-400 font-semibold">Live</span>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Result

