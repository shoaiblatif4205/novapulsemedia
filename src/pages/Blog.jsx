import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaClock, FaUser, FaSearch, FaTimes, FaTag } from 'react-icons/fa'
import { blogPosts, blogCategories } from '../data/blog'
import { organizationSchema } from '../utils/seo'

/* ── Schema ─────────────────────────────────────── */
const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "name": "NovaPulseMedia Blog",
  "description": "Expert guides on AI marketing, SEO, AEO, GEO, social media, and digital growth strategies.",
  "url": "https://novapulsemedia.com.pk/blog",
  "publisher": {
    "@type": "Organization",
    "name": "NovaPulseMedia",
    "url": "https://novapulsemedia.com.pk"
  },
  "blogPost": blogPosts.map(p => ({
    "@type": "BlogPosting",
    "headline": p.title,
    "description": p.excerpt,
    "url": `https://novapulsemedia.com.pk/blog/${p.slug}`,
    "datePublished": p.date,
    "author": { "@type": "Person", "name": p.author },
    "image": p.image,
    "articleSection": p.category,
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

/* ── Format date ─────────────────────────────────── */
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

/* ── Featured Post (first article) ──────────────── */
function FeaturedPost({ post }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="group glass-card overflow-hidden hover:border-brand-green/40 transition-all duration-300 lg:grid lg:grid-cols-2"
    >
      {/* Image */}
      <div className="relative h-64 lg:h-full overflow-hidden">
        <img src={post.image} alt={post.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/60 to-transparent lg:bg-gradient-to-t lg:from-brand-navy/50" />
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-brand-green text-white shadow-brand">
          Featured
        </span>
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col justify-center">
        <span className="inline-flex items-center gap-1.5 text-brand-green text-xs font-heading font-semibold mb-3">
          <FaTag className="text-[10px]" /> {post.category}
        </span>
        <h2 className="font-heading font-bold text-white text-2xl lg:text-3xl leading-tight mb-3 group-hover:text-brand-green transition-colors">
          {post.title}
        </h2>
        <p className="text-gray-400 font-body text-sm leading-relaxed mb-5 line-clamp-3">
          {post.excerpt}
        </p>
        <div className="flex items-center gap-4 text-gray-500 text-xs font-body mb-6">
          <span className="flex items-center gap-1.5"><FaUser className="text-brand-green" /> {post.author}</span>
          <span className="flex items-center gap-1.5"><FaClock className="text-brand-green" /> {post.readTime} read</span>
          <span>{formatDate(post.date)}</span>
        </div>
        <Link to={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-7 py-3 rounded-full hover:shadow-brand hover:scale-105 transition-all text-sm self-start">
          Read Full Article <FaArrowRight className="text-xs" />
        </Link>
      </div>
    </motion.div>
  )
}

/* ── Blog Card ───────────────────────────────────── */
function BlogCard({ post, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -5 }}
      className="group glass-card overflow-hidden hover:border-brand-green/40 transition-all duration-300 flex flex-col"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden shrink-0">
        <img src={post.image} alt={post.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent" />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-brand-green/20 border border-brand-green/30 text-brand-green backdrop-blur-sm">
          {post.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 text-gray-500 text-xs font-body mb-3">
          <span className="flex items-center gap-1"><FaClock className="text-brand-green text-[10px]" /> {post.readTime}</span>
          <span>·</span>
          <span>{formatDate(post.date)}</span>
        </div>
        <h3 className="font-heading font-bold text-white text-base leading-snug mb-2 group-hover:text-brand-green transition-colors line-clamp-2 flex-1">
          {post.title}
        </h3>
        <p className="text-gray-400 text-sm font-body leading-relaxed mb-4 line-clamp-2">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
          <span className="flex items-center gap-1.5 text-xs text-gray-500 font-body">
            <FaUser className="text-brand-green text-[10px]" /> {post.author}
          </span>
          <Link to={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-brand-green text-xs font-heading font-semibold group-hover:gap-2.5 transition-all">
            Read More <FaArrowRight className="text-[10px]" />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

/* ── Main Page ───────────────────────────────────── */
export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const featured = blogPosts[0]
  const restPosts = blogPosts.slice(1)

  const filtered = useMemo(() => {
    const pool = activeCategory === 'All' && !searchQuery ? restPosts : blogPosts
    return pool.filter(p => {
      const matchCat = activeCategory === 'All' || p.category === activeCategory
      const q = searchQuery.toLowerCase()
      const matchSearch = !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      return matchCat && matchSearch
    })
  }, [activeCategory, searchQuery])

  const showFeatured = activeCategory === 'All' && !searchQuery

  return (
    <>
      <Helmet>
        <title>Blog — AI Marketing, SEO & Digital Growth Insights | NovaPulseMedia</title>
        <meta name="description" content="Expert articles on AI digital marketing, SEO, AEO, GEO, Google Ads, TikTok strategy, content marketing, and more from NovaPulseMedia." />
        <meta name="keywords" content="digital marketing blog, SEO guides, AI marketing tips, social media strategy, content marketing, GEO optimization, AEO tips" />
        <link rel="canonical" href="https://novapulsemedia.com.pk/blog" />
        <meta property="og:title" content="Blog — NovaPulseMedia Digital Marketing Insights" />
        <meta property="og:description" content="Expert guides on AI marketing, SEO, AEO, GEO, PPC, social media, and digital growth strategies." />
        <meta property="og:url" content="https://novapulsemedia.com.pk/blog" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(blogSchema)}</script>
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
            <SectionBadge>Knowledge Hub</SectionBadge>
            <h1 className="font-heading font-bold text-4xl lg:text-6xl text-white mb-5 leading-tight">
              Digital Marketing<br />
              <span className="gradient-text">Insights & Guides</span>
            </h1>
            <p className="text-gray-400 text-lg font-body max-w-2xl mx-auto leading-relaxed">
              Stay ahead with expert articles on AI marketing, SEO, AEO, GEO, social media strategy, Google Ads, and everything digital growth — written by our team of specialists.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Filter + Search bar ── */}
      <section className="py-6 bg-brand-navyMid border-y border-brand-green/10 sticky top-[73px] z-30 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-4 items-center justify-between">

          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {blogCategories.map(cat => (
              <button key={cat} onClick={() => { setActiveCategory(cat); setSearchQuery('') }}
                className={`px-4 py-1.5 rounded-full text-xs font-heading font-semibold border transition-all ${activeCategory === cat
                  ? 'gradient-bg text-white border-transparent shadow-brand'
                  : 'border-white/10 text-gray-400 hover:border-brand-green/40 hover:text-white bg-white/3'}`}>
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-60">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs" />
            <input type="text" placeholder="Search articles..."
              value={searchQuery}
              onChange={e => { setSearchQuery(e.target.value); setActiveCategory('All') }}
              className="w-full pl-9 pr-9 py-2.5 rounded-full bg-white/5 border border-white/10 text-white text-sm font-body placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors" />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                <FaTimes className="text-xs" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── Articles ── */}
      <section className="section-padding bg-brand-navy">
        <div className="max-w-7xl mx-auto px-6">

          {/* Featured post */}
          <AnimatePresence>
            {showFeatured && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mb-10">
                <FeaturedPost post={featured} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results count */}
          {(activeCategory !== 'All' || searchQuery) && (
            <div className="flex items-center justify-between mb-6">
              <p className="text-gray-400 text-sm font-body">
                <span className="text-brand-green font-semibold">{filtered.length}</span> article{filtered.length !== 1 ? 's' : ''} found
                {searchQuery && <span> for "<span className="text-white">{searchQuery}</span>"</span>}
              </p>
              <button onClick={() => { setActiveCategory('All'); setSearchQuery('') }}
                className="text-xs text-brand-green hover:underline font-heading font-semibold flex items-center gap-1">
                <FaTimes className="text-[10px]" /> Clear
              </button>
            </div>
          )}

          {/* Grid */}
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={activeCategory + searchQuery}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filtered.map((post, i) => (
                  <BlogCard key={post.id} post={post} index={i} />
                ))}
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="text-center py-20">
                <div className="text-5xl mb-4">📭</div>
                <h3 className="font-heading font-bold text-white text-xl mb-2">No articles found</h3>
                <p className="text-gray-400 font-body text-sm mb-6">Try a different category or search term.</p>
                <button onClick={() => { setActiveCategory('All'); setSearchQuery('') }}
                  className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-6 py-2.5 rounded-full text-sm">
                  Show All Articles
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── Newsletter CTA ── */}
      <section className="py-24 bg-brand-navyMid relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-brand-green/8 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-brand-dark/8 blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <SectionBadge>Stay Updated</SectionBadge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white mb-4">
              Want Expert Marketing Tips<br />
              <span className="gradient-text">In Your Inbox?</span>
            </h2>
            <p className="text-gray-400 font-body mb-8 leading-relaxed">
              Get the latest SEO updates, AI marketing strategies, and digital growth insights delivered directly to your inbox — no spam, unsubscribe anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-8">
              <input type="email" placeholder="Enter your email address"
                className="flex-1 px-5 py-3.5 rounded-full bg-white/5 border border-white/10 text-white text-sm font-body placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors" />
              <button className="gradient-bg text-white font-heading font-semibold px-7 py-3.5 rounded-full hover:shadow-brand hover:scale-105 transition-all text-sm whitespace-nowrap">
                Subscribe Free
              </button>
            </div>
            <p className="text-gray-600 text-xs font-body">No spam. Unsubscribe anytime. 100% free.</p>
            <div className="mt-8 pt-6 border-t border-white/5">
              <p className="text-gray-400 font-body text-sm mb-4">Want personalised marketing help?</p>
              <Link to="/contact"
                className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-8 py-3 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all text-sm">
                Book Free Consultation <FaArrowRight />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}