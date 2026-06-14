import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaClock, FaUser } from 'react-icons/fa'
import SectionBadge from '../ui/SectionBadge'
import { blogPosts } from '../../data/blog'

export default function BlogPreview() {
  const latest = blogPosts.slice(0, 3)
  return (
    <section className="section-padding bg-brand-navyMid">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionBadge>Latest Insights</SectionBadge>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
            Digital Marketing <span className="gradient-text">Knowledge Hub</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto font-body">Stay ahead with expert guides on SEO, AI marketing, social media strategy, and the latest digital trends.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {latest.map((post, i) => (
            <motion.div key={post.id}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="group glass-card overflow-hidden hover:border-brand-green/40 transition-all duration-300">
              <div className="relative h-48 overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-brand-green/20 border border-brand-green/30 text-brand-green">
                  {post.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-gray-500 text-xs mb-3 font-body">
                  <span className="flex items-center gap-1"><FaUser className="text-brand-green" /> {post.author}</span>
                  <span className="flex items-center gap-1"><FaClock className="text-brand-green" /> {post.readTime} read</span>
                </div>
                <h3 className="font-heading font-bold text-white text-base mb-2 leading-snug group-hover:text-brand-green transition-colors line-clamp-2">{post.title}</h3>
                <p className="text-gray-400 text-sm font-body mb-4 line-clamp-2">{post.excerpt}</p>
                <Link to={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-brand-green text-sm font-heading font-semibold group-hover:gap-3 transition-all">
                  Read More <FaArrowRight className="text-xs" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/blog" className="inline-flex items-center gap-2 border-2 border-brand-green text-brand-green font-heading font-semibold px-8 py-3.5 rounded-full hover:bg-brand-green hover:text-white transition-all duration-300">
            View All Articles <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  )
}
