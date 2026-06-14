import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaSearch, FaTimes } from 'react-icons/fa'
import { portfolioProjects, categories } from '../data/portfolio'
import { organizationSchema } from '../utils/seo'

/* ── Schema ─────────────────────────────────────── */
const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "NovaPulseMedia Portfolio",
  "description": "20+ successful digital marketing and web development projects across 10+ industries worldwide.",
  "url": "https://novapulsemedia.com.pk/portfolio",
  "hasPart": portfolioProjects.map(p => ({
    "@type": "CreativeWork",
    "name": p.title,
    "description": p.shortDesc,
    "url": `https://novapulsemedia.com.pk/portfolio/${p.slug}`,
    "genre": p.category,
  }))
}

/* ── Badge ───────────────────────────────────────── */
function SectionBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-widest uppercase text-brand-green border border-brand-green/30 bg-brand-green/10 mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
      {children}
    </span>
  )
}

/* ── Project Card ────────────────────────────────── */
function ProjectCard({ project, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      whileHover={{ y: -6 }}
      className="group glass-card overflow-hidden hover:border-brand-green/40 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-transparent" />

        {/* Category badge */}
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-brand-green/20 border border-brand-green/30 text-brand-green backdrop-blur-sm">
          {project.category}
        </span>

        {/* Industry */}
        <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-body bg-black/40 border border-white/10 text-gray-300 backdrop-blur-sm">
          {project.industry}
        </span>

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link
            to={`/portfolio/${project.slug}`}
            className="inline-flex items-center gap-2 gradient-bg text-white text-sm font-heading font-semibold px-5 py-2.5 rounded-full shadow-brand hover:scale-105 transition-transform"
          >
            View Case Study <FaArrowRight className="text-xs" />
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-heading font-bold text-white text-lg mb-1.5 group-hover:text-brand-green transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm font-body leading-relaxed mb-4 line-clamp-2">
          {project.shortDesc}
        </p>

        {/* Results */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.results.slice(0, 2).map(r => (
            <span key={r} className="text-xs px-2.5 py-1 rounded-full bg-brand-green/10 text-brand-green border border-brand-green/20 font-body">
              {r}
            </span>
          ))}
        </div>

        {/* Tags + CTA row */}
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            {project.tags.slice(0, 2).map(t => (
              <span key={t} className="text-xs px-2 py-0.5 rounded bg-white/5 text-gray-500 border border-white/8 font-body">
                {t}
              </span>
            ))}
          </div>
          <Link
            to={`/portfolio/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-brand-green text-xs font-heading font-semibold group-hover:gap-2.5 transition-all"
          >
            Details <FaArrowRight className="text-[10px]" />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

/* ── Main Page ───────────────────────────────────── */
export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = useMemo(() => {
    return portfolioProjects.filter(p => {
      const matchCat = activeCategory === 'All' || p.category === activeCategory
      const q = searchQuery.toLowerCase()
      const matchSearch = !q ||
        p.title.toLowerCase().includes(q) ||
        p.industry.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      return matchCat && matchSearch
    })
  }, [activeCategory, searchQuery])

  /* category counts */
  const counts = useMemo(() => {
    const map = { All: portfolioProjects.length }
    categories.slice(1).forEach(c => {
      map[c] = portfolioProjects.filter(p => p.category === c).length
    })
    return map
  }, [])

  return (
    <>
      <Helmet>
        <title>Portfolio — 20+ Successful Projects | NovaPulseMedia</title>
        <meta name="description" content="Explore NovaPulseMedia's portfolio of 20+ successful digital marketing, SEO, web development, and design projects across 10+ industries worldwide." />
        <meta name="keywords" content="digital marketing portfolio, web development projects, SEO case studies, social media marketing results, NovaPulseMedia work" />
        <link rel="canonical" href="https://novapulsemedia.com.pk/portfolio" />
        <meta property="og:title" content="Portfolio — NovaPulseMedia" />
        <meta property="og:description" content="20+ successful projects across e-commerce, SaaS, healthcare, real estate, and more. See real results from real campaigns." />
        <meta property="og:url" content="https://novapulsemedia.com.pk/portfolio" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(portfolioSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      </Helmet>

      {/* ── Hero ── */}
      <section className="relative pt-28 pb-20 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-brand-green/8 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-brand-dark/8 blur-3xl" />
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: 'linear-gradient(rgba(66,196,139,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(66,196,139,0.3) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <SectionBadge>Our Work</SectionBadge>
            <h1 className="font-heading font-bold text-4xl lg:text-6xl text-white mb-5 leading-tight">
              Real Projects.<br />
              <span className="gradient-text">Real Results.</span>
            </h1>
            <p className="text-gray-400 text-lg font-body max-w-2xl mx-auto mb-8 leading-relaxed">
              Explore 20+ successful case studies spanning e-commerce, SaaS, healthcare, real estate, education, and more — each backed by measurable, data-driven outcomes.
            </p>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-6 justify-center text-sm font-body">
              {[
                { v: '20+', l: 'Projects Shown' },
                { v: '10+', l: 'Industries' },
                { v: '150+', l: 'Happy Clients' },
                { v: '5★', l: 'Average Rating' },
              ].map(s => (
                <div key={s.l} className="flex items-center gap-2">
                  <span className="font-heading font-bold text-brand-green text-base">{s.v}</span>
                  <span className="text-gray-500">{s.l}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Filter + Search ── */}
      <section className="py-8 bg-brand-navyMid border-y border-brand-green/10 sticky top-[73px] z-30 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">

            {/* Category tabs */}
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-heading font-semibold border transition-all ${activeCategory === cat
                    ? 'gradient-bg text-white border-transparent shadow-brand'
                    : 'border-white/10 text-gray-400 hover:border-brand-green/40 hover:text-white bg-white/3'}`}>
                  {cat}
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${activeCategory === cat ? 'bg-white/20' : 'bg-white/10'}`}>
                    {counts[cat] || 0}
                  </span>
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-64">
              <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-9 py-2.5 rounded-full bg-white/5 border border-white/10 text-white text-sm font-body placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors">
                  <FaTimes className="text-xs" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Projects Grid ── */}
      <section className="section-padding bg-brand-navy">
        <div className="max-w-7xl mx-auto px-6">

          {/* Results count */}
          <div className="flex items-center justify-between mb-8">
            <p className="text-gray-400 text-sm font-body">
              Showing <span className="text-brand-green font-semibold">{filtered.length}</span> project{filtered.length !== 1 ? 's' : ''}
              {activeCategory !== 'All' && <span> in <span className="text-white">{activeCategory}</span></span>}
              {searchQuery && <span> for "<span className="text-white">{searchQuery}</span>"</span>}
            </p>
            {(activeCategory !== 'All' || searchQuery) && (
              <button onClick={() => { setActiveCategory('All'); setSearchQuery('') }}
                className="text-xs text-brand-green hover:underline font-heading font-semibold flex items-center gap-1">
                <FaTimes className="text-[10px]" /> Clear filters
              </button>
            )}
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={activeCategory + searchQuery}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filtered.map((project, i) => (
                  <ProjectCard key={project.id} project={project} index={i} />
                ))}
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-center py-24">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="font-heading font-bold text-white text-xl mb-2">No projects found</h3>
                <p className="text-gray-400 font-body text-sm mb-6">Try a different category or search term.</p>
                <button onClick={() => { setActiveCategory('All'); setSearchQuery('') }}
                  className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-6 py-2.5 rounded-full text-sm">
                  Show All Projects
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-brand-navyMid relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-brand-green/8 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-brand-dark/8 blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <SectionBadge>Start Your Project</SectionBadge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white mb-4">
              Want Results Like These<br />
              <span className="gradient-text">For Your Business?</span>
            </h2>
            <p className="text-gray-400 font-body mb-8 leading-relaxed">
              Every project in our portfolio started with a free consultation. Let's talk about your goals and build your next success story together.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact"
                className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-10 py-4 rounded-full hover:shadow-brand hover:scale-105 transition-all text-base">
                Start Your Project <FaArrowRight />
              </Link>
              <Link to="/services"
                className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-8 py-4 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all text-base">
                View Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}