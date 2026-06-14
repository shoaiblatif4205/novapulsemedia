import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa'
import SectionBadge from '../ui/SectionBadge'
import { portfolioProjects } from '../../data/portfolio'

const featured = portfolioProjects.slice(0, 6)

export default function PortfolioPreview() {
  return (
    <section className="section-padding bg-brand-navy">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionBadge>Our Work</SectionBadge>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
            Featured <span className="gradient-text">Portfolio Projects</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-2xl mx-auto font-body">
            Real results for real businesses. Explore a selection of our most impactful projects across different industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featured.map((project, i) => (
            <motion.div key={project.id}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group glass-card overflow-hidden hover:border-brand-green/40 transition-all duration-300">
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <img src={project.image} alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/30 to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-brand-green/20 border border-brand-green/30 text-brand-green">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-gray-500 text-xs font-body">{project.industry}</span>
                <h3 className="font-heading font-bold text-white text-lg mt-1 mb-2 group-hover:text-brand-green transition-colors">{project.title}</h3>
                <p className="text-gray-400 text-sm font-body mb-4 line-clamp-2">{project.shortDesc}</p>

                {/* Results */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.results.slice(0, 2).map(r => (
                    <span key={r} className="text-xs px-2 py-1 rounded-full bg-brand-green/10 text-brand-green border border-brand-green/20">{r}</span>
                  ))}
                </div>

                <Link to={`/portfolio/${project.slug}`}
                  className="inline-flex items-center gap-2 text-brand-green text-sm font-heading font-semibold group-hover:gap-3 transition-all">
                  View Case Study <FaArrowRight className="text-xs" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/portfolio"
            className="inline-flex items-center gap-2 border-2 border-brand-green text-brand-green font-heading font-semibold px-8 py-3.5 rounded-full hover:bg-brand-green hover:text-white transition-all duration-300">
            View All 20+ Projects <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  )
}
