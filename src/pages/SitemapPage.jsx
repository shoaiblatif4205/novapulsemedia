import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaSitemap, FaHome, FaInfoCircle, FaCogs, FaBriefcase, FaPen, FaUsers, FaEnvelope, FaShieldAlt, FaFileContract } from 'react-icons/fa'
import { serviceCategories } from '../data/services'
import { portfolioProjects } from '../data/portfolio'
import { blogPosts } from '../data/blog'
import { openPositions } from '../data/careers'

function SectionBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-widest uppercase text-brand-green border border-brand-green/30 bg-brand-green/10 mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
      {children}
    </span>
  )
}

const mainPages = [
  { label: 'Home', to: '/', icon: FaHome, desc: 'AI Digital Marketing Agency' },
  { label: 'About Us', to: '/about', icon: FaInfoCircle, desc: 'Our story, mission & team' },
  { label: 'Services', to: '/services', icon: FaCogs, desc: 'All digital marketing services' },
  { label: 'Portfolio', to: '/portfolio', icon: FaBriefcase, desc: '20+ successful projects' },
  { label: 'Blog', to: '/blog', icon: FaPen, desc: 'Marketing insights & guides' },
  { label: 'Team', to: '/team', icon: FaUsers, desc: 'Meet our expert team' },
  { label: 'Career', to: '/career', icon: FaBriefcase, desc: 'Join NovaPulseMedia' },
  { label: 'Contact Us', to: '/contact', icon: FaEnvelope, desc: 'Get a free consultation' },
  { label: 'Privacy Policy', to: '/privacy-policy', icon: FaShieldAlt, desc: 'How we protect your data' },
  { label: 'Terms & Conditions', to: '/terms', icon: FaFileContract, desc: 'Our service terms' },
]

function SitemapGroup({ icon: Icon, title, color, links }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="glass-card p-6 hover:border-brand-green/30 transition-all"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/10">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
          <Icon size={18} style={{ color }} />
        </div>
        <h2 className="font-heading font-bold text-white text-base">{title}</h2>
        <span className="ml-auto text-xs font-body text-gray-500 border border-white/10 px-2.5 py-0.5 rounded-full">
          {links.length}
        </span>
      </div>

      {/* Links */}
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to}
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-brand-green transition-colors group py-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-green/30 group-hover:bg-brand-green transition-colors shrink-0" />
              <span className="group-hover:translate-x-1 transition-transform">{link.label}</span>
              {link.badge && (
                <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-brand-green/10 text-brand-green border border-brand-green/20">
                  {link.badge}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}

export default function SitemapPage() {
  return (
    <>
      <Helmet>
        <title>HTML Sitemap — NovaPulseMedia</title>
        <meta name="description" content="Browse the complete sitemap of NovaPulseMedia — all pages, services, portfolio projects, blog articles, and more in one place." />
        <link rel="canonical" href="https://novapulsemedia.com.pk/sitemap" />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-28 pb-16 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-brand-green/6 blur-3xl" />
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: 'linear-gradient(rgba(66,196,139,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(66,196,139,0.3) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl gradient-bg mb-6 shadow-brand">
              <FaSitemap size={24} className="text-white" />
            </div>
            <SectionBadge>Navigation</SectionBadge>
            <h1 className="font-heading font-bold text-4xl lg:text-5xl text-white mb-4 leading-tight">
              HTML <span className="gradient-text">Sitemap</span>
            </h1>
            <p className="text-gray-400 font-body text-base leading-relaxed max-w-xl mx-auto">
              A complete overview of all pages, services, portfolio projects, and blog articles available on NovaPulseMedia.
            </p>
            {/* Stats */}
            <div className="flex flex-wrap gap-6 justify-center mt-6 text-sm font-body">
              {[
                { v: mainPages.length, l: 'Main Pages' },
                { v: serviceCategories.length, l: 'Services' },
                { v: portfolioProjects.length, l: 'Projects' },
                { v: blogPosts.length, l: 'Articles' },
              ].map(s => (
                <div key={s.l} className="flex items-center gap-2">
                  <span className="font-heading font-bold text-brand-green">{s.v}</span>
                  <span className="text-gray-500">{s.l}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sitemap grid */}
      <section className="section-padding bg-brand-navyMid">
        <div className="max-w-7xl mx-auto px-6 space-y-10">

          {/* Main Pages */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px flex-1 bg-brand-green/20" />
              <span className="text-xs font-heading font-semibold uppercase tracking-widest text-brand-green">Main Pages</span>
              <div className="h-px flex-1 bg-brand-green/20" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {mainPages.map((page, i) => {
                const Icon = page.icon
                return (
                  <motion.div key={page.to}
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.05 }}
                    whileHover={{ y: -3 }}>
                    <Link to={page.to}
                      className="flex flex-col items-center gap-2 p-4 glass-card text-center hover:border-brand-green/40 transition-all group h-full">
                      <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon size={15} className="text-white" />
                      </div>
                      <span className="font-heading font-semibold text-white text-sm group-hover:text-brand-green transition-colors">{page.label}</span>
                      <span className="text-gray-500 text-xs font-body leading-tight">{page.desc}</span>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Services + Portfolio + Blog + Careers */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px flex-1 bg-brand-green/20" />
              <span className="text-xs font-heading font-semibold uppercase tracking-widest text-brand-green">All Sections</span>
              <div className="h-px flex-1 bg-brand-green/20" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

              {/* Services */}
              <SitemapGroup
                icon={FaCogs} title="Services" color="#42C48B"
                links={serviceCategories.map(s => ({ label: s.title, to: `/services/${s.slug}` }))}
              />

              {/* Portfolio */}
              <SitemapGroup
                icon={FaBriefcase} title="Portfolio Projects" color="#8B5CF6"
                links={portfolioProjects.map(p => ({ label: p.title, to: `/portfolio/${p.slug}`, badge: p.industry }))}
              />

              {/* Blog */}
              <SitemapGroup
                icon={FaPen} title="Blog Articles" color="#3B82F6"
                links={blogPosts.map(p => ({ label: p.title, to: `/blog/${p.slug}`, badge: p.category }))}
              />

              {/* Careers + Sub-services */}
              <div className="space-y-5">
                <SitemapGroup
                  icon={FaUsers} title="Open Positions" color="#F59E0B"
                  links={openPositions.map(j => ({ label: j.title, to: '/career', badge: j.type.split('/')[0].trim() }))}
                />
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
                  className="glass-card p-5 border-brand-green/20 text-center">
                  <p className="text-gray-400 font-body text-xs mb-3 leading-relaxed">Looking for something specific? Use the XML sitemap for search engines.</p>
                  <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-brand-green text-xs font-heading font-semibold hover:underline">
                    View XML Sitemap <FaArrowRight className="text-[10px]" />
                  </a>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Sub-services full list */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px flex-1 bg-brand-green/20" />
              <span className="text-xs font-heading font-semibold uppercase tracking-widest text-brand-green">All Sub-Services</span>
              <div className="h-px flex-1 bg-brand-green/20" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {serviceCategories.map((cat, i) => (
                <motion.div key={cat.id}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                  className="glass-card p-5 hover:border-brand-green/20 transition-all">
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10">
                    <span className="font-heading font-bold text-white text-sm">{cat.title}</span>
                    <span className="ml-auto text-xs text-gray-500">{cat.subServices.length} services</span>
                  </div>
                  <ul className="grid grid-cols-2 gap-1">
                    {cat.subServices.map(sub => (
                      <li key={sub.slug}>
                        <Link to={`/services/${cat.slug}`}
                          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-brand-green transition-colors py-1 group">
                          <span className="w-1 h-1 rounded-full bg-brand-green/30 group-hover:bg-brand-green transition-colors shrink-0" />
                          {sub.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="glass-card p-8 border-brand-green/20 text-center">
            <h3 className="font-heading font-bold text-white text-xl mb-2">
              Can't Find What You're Looking For?
            </h3>
            <p className="text-gray-400 font-body text-sm mb-6">
              Contact us directly and we will point you in the right direction.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link to="/contact"
                className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-8 py-3 rounded-full hover:shadow-brand hover:scale-105 transition-all text-sm">
                Contact Us <FaArrowRight />
              </Link>
              <Link to="/"
                className="inline-flex items-center gap-2 border border-brand-green/40 text-brand-green font-heading font-semibold px-7 py-3 rounded-full hover:bg-brand-green/10 transition-all text-sm">
                Go to Homepage
              </Link>
            </div>
          </motion.div>

        </div>
      </section>
    </>
  )
}