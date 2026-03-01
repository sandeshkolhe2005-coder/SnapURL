import { motion } from 'framer-motion'

export default function Header() {
  return (
    <motion.header
      className="text-center mb-12"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
        Snip
      </h1>
      <p className="text-lg md:text-xl text-white/70 font-light">
        Shorten URLs in a snap
      </p>
      <motion.div
        className="h-1 w-24 bg-gradient-to-r from-blue-400 to-purple-600 mx-auto mt-6"
        initial={{ width: 0 }}
        animate={{ width: 96 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      />
    </motion.header>
  )
}
