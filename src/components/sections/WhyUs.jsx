import { motion } from 'framer-motion'
import SectionBadge from '../ui/SectionBadge'
import { FaRobot, FaChartLine, FaUsers, FaShieldAlt, FaBullseye, FaHeadset } from 'react-icons/fa'

const reasons = [
  { icon: FaRobot, title: 'AI-Powered Strategies', desc: 'We leverage cutting-edge AI tools to automate campaigns, analyse data, and deliver smarter marketing decisions that outperform traditional methods.', color: '#42C48B' },
  { icon: FaChartLine, title: 'Data-Driven Results', desc: 'Every campaign is backed by real analytics. We track KPIs, optimise continuously, and report transparently so you always know your ROI.', color: '#3B82F6' },
  { icon: FaUsers, title: 'Dedicated Expert Team', desc: 'A team of 25+ certified specialists across SEO, paid media, development, design, and content — all focused on your growth.', color: '#8B5CF6' },
  { icon: FaShieldAlt, title: 'Proven Track Record', desc: '200+ successful projects across e-commerce, SaaS, healthcare, real estate, and more. Our results speak louder than promises.', color: '#EC4899' },
  { icon: FaBullseye, title: 'Custom Strategies', desc: 'No cookie-cutter solutions. Every strategy is tailored to your specific industry, audience, goals, and budget for maximum impact.', color: '#F59E0B' },
  { icon: FaHeadset, title: '24/7 Client Support', desc: 'Dedicated account managers, transparent reporting dashboards, and responsive support — we are always here when you need us.', color: '#EF4444' },
]

export default function WhyUs() {
  return (
    <section className="section-padding bg-brand-navy relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 80% 50%, #42C48B 0%, transparent 60%)' }} />

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-14">
          <SectionBadge>Why Choose Us</SectionBadge>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
            The <span className="gradient-text">NovaPulseMedia</span> Advantage
          </h2>
          <p className="text-gray-400 mt-3 max-w-2xl mx-auto font-body">
            We are not just another marketing agency. We are your growth partner — combining technology, creativity, and strategy to deliver results that matter.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div key={item.title}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className="glass-card p-7 group hover:border-brand-green/30 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}25` }}>
                  <Icon size={20} style={{ color: item.color }} />
                </div>
                <h3 className="font-heading font-bold text-white text-lg mb-2 group-hover:text-brand-green transition-colors">{item.title}</h3>
                <p className="text-gray-400 text-sm font-body leading-relaxed">{item.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
