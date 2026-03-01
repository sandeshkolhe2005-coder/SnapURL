import React from 'react'
import { motion } from 'framer-motion'

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.footer
      className="mt-16 pt-12 border-t border-white/10 text-center text-white/60"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <motion.p variants={itemVariants} className="text-sm mb-3">
        Made with ⚡ for the web
      </motion.p>
      <motion.p variants={itemVariants} className="text-xs text-white/40">
        © {new Date().getFullYear()} Snip. All rights reserved.
      </motion.p>
    </motion.footer>
  )
}
