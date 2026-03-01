import { motion } from 'framer-motion'

export default function AnimatedCard({ children }) {
  return (
    <motion.div
      className="glass-card p-8 md:p-12 max-w-2xl w-full"
      initial={{
        opacity: 0,
        y: 40,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.7,
        ease: 'easeOut',
      }}
      whileHover={{
        y: -5,
      }}
    >
      {children}
    </motion.div>
  )
}
