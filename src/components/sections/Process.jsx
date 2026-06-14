import { motion } from 'framer-motion'
import SectionBadge from '../ui/SectionBadge'

const steps = [
  { step: '01', title: 'Discovery & Audit', desc: 'We deep-dive into your business, audience, competition, and current digital presence to identify opportunities and gaps.', icon: '🔍' },
  { step: '02', title: 'Strategy Blueprint', desc: 'Our experts craft a customised digital marketing strategy aligned with your goals, timeline, and budget.', icon: '📋' },
  { step: '03', title: 'Creative Execution', desc: 'From content creation to ad campaigns and website builds — we execute with precision, creativity, and speed.', icon: '🚀' },
  { step: '04', title: 'Launch & Optimise', desc: 'We go live and continuously monitor, A/B test, and optimise campaigns for peak performance and ROI.', icon: '📈' },
  { step: '05', title: 'Report & Scale', desc: 'Transparent monthly reports, strategy reviews, and scaling plans to keep your growth momentum going.', icon: '🏆' },
]

export default function Process() {
  return (
    <section className="section-padding bg-brand-navyMid overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionBadge>How We Work</SectionBadge>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
            Our <span className="gradient-text">Proven Process</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto font-body">A streamlined, transparent process built for results — from first conversation to long-term growth.</p>
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden lg:flex items-start gap-0 relative">
          {/* Connector line */}
          <div className="absolute top-10 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-brand-green/40 to-transparent" />

          {steps.map((step, i) => (
            <motion.div key={step.step}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }}
              className="flex-1 flex flex-col items-center text-center px-4 group">
              {/* Circle */}
              <div className="relative z-10 w-20 h-20 rounded-full gradient-bg flex items-center justify-center mb-6 group-hover:shadow-brand transition-all duration-300 group-hover:scale-110">
                <span className="text-2xl">{step.icon}</span>
              </div>
              <span className="font-heading font-bold text-brand-green text-xs tracking-widest mb-2">{step.step}</span>
              <h3 className="font-heading font-bold text-white text-base mb-2">{step.title}</h3>
              <p className="text-gray-400 text-xs font-body leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Mobile: vertical */}
        <div className="lg:hidden space-y-4">
          {steps.map((step, i) => (
            <motion.div key={step.step}
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-start gap-5 glass-card p-5">
              <div className="w-14 h-14 rounded-full gradient-bg flex items-center justify-center shrink-0">
                <span className="text-xl">{step.icon}</span>
              </div>
              <div>
                <span className="text-brand-green text-xs font-heading font-bold tracking-widest">{step.step}</span>
                <h3 className="font-heading font-bold text-white text-base mt-0.5 mb-1">{step.title}</h3>
                <p className="text-gray-400 text-sm font-body leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
