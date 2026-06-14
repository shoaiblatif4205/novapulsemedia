import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaRobot, FaSearch, FaCode, FaPalette, FaPen, FaVideo, FaArrowRight } from 'react-icons/fa'
import SectionBadge from '../ui/SectionBadge'
import { serviceCategories } from '../../data/services'

const iconMap = { FaRobot, FaSearch, FaCode, FaPalette, FaPen, FaVideo }

export default function ServicesOverview() {
  return (
    <section className="section-padding bg-brand-navyMid">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionBadge>What We Do</SectionBadge>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
            Full-Suite <span className="gradient-text">Digital Services</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-2xl mx-auto font-body">
            From SEO and paid ads to website development and brand design — everything your business needs to dominate the digital landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {serviceCategories.map((service, i) => {
            const Icon = iconMap[service.icon] || FaRobot
            return (
              <motion.div key={service.id}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group glass-card p-7 hover:border-brand-green/40 transition-all duration-300 cursor-pointer">
                <Link to={`/services/${service.slug}`} className="block h-full">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                    style={{ background: `${service.color}18`, border: `1px solid ${service.color}30` }}>
                    <Icon size={24} style={{ color: service.color }} />
                  </div>

                  <h3 className="font-heading font-bold text-lg text-white mb-2 group-hover:text-brand-green transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-400 text-sm font-body leading-relaxed mb-5">{service.shortDesc}</p>

                  {/* Sub services preview */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {service.subServices.slice(0, 3).map(sub => (
                      <span key={sub.slug} className="text-xs px-3 py-1 rounded-full bg-white/5 text-gray-400 border border-white/10">
                        {sub.title}
                      </span>
                    ))}
                    {service.subServices.length > 3 && (
                      <span className="text-xs px-3 py-1 rounded-full bg-brand-green/10 text-brand-green border border-brand-green/20">
                        +{service.subServices.length - 3} more
                      </span>
                    )}
                  </div>

                  <span className="inline-flex items-center gap-2 text-brand-green text-sm font-semibold font-heading group-hover:gap-3 transition-all">
                    Explore Service <FaArrowRight className="text-xs" />
                  </span>
                </Link>
              </motion.div>
            )
          })}
        </div>

        <div className="text-center">
          <Link to="/services"
            className="inline-flex items-center gap-2 border-2 border-brand-green text-brand-green font-heading font-semibold px-8 py-3.5 rounded-full hover:bg-brand-green hover:text-white transition-all duration-300">
            View All Services <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  )
}
