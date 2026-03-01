import { motion } from 'framer-motion'
import { Zap, Lock, Share2, BarChart3 } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Generate short URLs in milliseconds',
  },
  {
    icon: Lock,
    title: 'Secure',
    description: 'Your URLs are protected and encrypted',
  },
  {
    icon: Share2,
    title: 'Easy Share',
    description: 'Copy and share with just one click',
  },
  {
    icon: BarChart3,
    title: 'Track Clicks',
    description: 'Real-time analytics for your links',
  },
]

export default function FeatureHighlights() {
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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.section
      className="mt-24 max-w-4xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
    >
      <motion.h2
        className="text-center text-3xl md:text-4xl font-bold text-white mb-12"
        variants={itemVariants}
      >
        Why Choose <span className="gradient-text">Snip?</span>
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <motion.div
              key={index}
              className="glass-card p-8 cursor-pointer"
              variants={itemVariants}
              whileHover={{
                y: -8,
                boxShadow: '0 20px 60px rgba(14, 165, 233, 0.2)',
              }}
            >
              <motion.div
                className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center mb-4"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <Icon className="w-6 h-6 text-white" />
              </motion.div>
              <h3 className="text-lg font-bold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-white/60">{feature.description}</p>
            </motion.div>
          )
        })}
      </div>
    </motion.section>
  )
}
