import { motion } from 'framer-motion'

export default function GlassCard({ children, className = '', hover = true, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -5, boxShadow: '0 0 40px rgba(66,196,139,0.15)' } : {}}
      className={`glass-card p-6 ${className}`}
    >
      {children}
    </motion.div>
  )
}
