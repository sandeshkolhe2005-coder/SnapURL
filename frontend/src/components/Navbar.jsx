import { motion } from 'framer-motion'
import { Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Navbar() {
  function AuthLinks() {
    const { user, logout } = useAuth()
    if (user) {
      return (
        <div className="flex items-center gap-2">
          <span className="text-white/80">{user.username}</span>
          <button
            onClick={logout}
            className="px-3 py-1 text-sm bg-red-500 rounded hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      )
    }
    return (
      <div className="flex items-center gap-2">
        <Link
          to="/login"
          className="px-3 py-1 text-sm bg-blue-500 rounded hover:bg-blue-600"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="px-3 py-1 text-sm bg-green-500 rounded hover:bg-green-600"
        >
          Sign&nbsp;up
        </Link>
      </div>
    )
  }

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="backdrop-blur-md bg-white/10 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">⚡</span>
            </div>
            <span className="text-xl font-bold text-white">Snip</span>
          </motion.div>

          {/* right actions */}
          <div className="flex items-center gap-4">
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github className="w-5 h-5 text-white/80" />
              <span className="text-sm text-white/80 hover:text-white">GitHub</span>
            </motion.a>

            {/* auth links */}
            <AuthLinks />
          </div>
        </div>
      </div>
    </motion.nav>
  )
}
