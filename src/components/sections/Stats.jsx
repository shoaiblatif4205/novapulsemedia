import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import { motion } from 'framer-motion'
import SectionBadge from '../ui/SectionBadge'

const stats = [
  { value: 200, suffix: '+', label: 'Projects Delivered', desc: 'Across 10+ industries worldwide', icon: '🚀' },
  { value: 150, suffix: '+', label: 'Happy Clients', desc: 'Businesses scaling with us', icon: '⭐' },
  { value: 25, suffix: '+', label: 'Expert Team', desc: 'Certified marketing specialists', icon: '👥' },
  { value: 5, suffix: '+', label: 'Years Experience', desc: 'Building digital success stories', icon: '🏆' },
]

function StatCard({ stat, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, boxShadow: '0 0 40px rgba(66,196,139,0.15)' }}
      className="glass-card p-8 text-center group cursor-default">
      <div className="text-4xl mb-4">{stat.icon}</div>
      <div className="font-heading font-bold text-4xl lg:text-5xl gradient-text mb-2">
        {inView ? <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} /> : `0${stat.suffix}`}
      </div>
      <div className="font-heading font-semibold text-white text-lg mb-1">{stat.label}</div>
      <div className="text-gray-400 text-sm font-body">{stat.desc}</div>
    </motion.div>
  )
}

export default function Stats() {
  return (
    <section className="section-padding bg-brand-navy">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionBadge>Our Numbers</SectionBadge>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
            Results That <span className="gradient-text">Speak for Themselves</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto font-body">Real numbers from real campaigns. Every metric reflects our commitment to delivering measurable growth.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => <StatCard key={stat.label} stat={stat} index={i} />)}
        </div>
      </div>
    </section>
  )
}
