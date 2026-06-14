import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import {
  FaArrowRight, FaRobot, FaSearch, FaCode, FaPalette,
  FaPen, FaVideo, FaCheckCircle, FaChevronRight
} from 'react-icons/fa'
import { serviceCategories } from '../data/services'
import { organizationSchema } from '../utils/seo'

/* ── Schema ─────────────────────────────────────── */
const servicesPageSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "NovaPulseMedia Services",
  "url": "https://novapulsemedia.com.pk/services",
  "itemListElement": serviceCategories.map((s, i) => ({
    "@type": "ListItem",
    "position": i + 1,
    "name": s.title,
    "url": `https://novapulsemedia.com.pk/services/${s.slug}`
  }))
}

/* ── Icon map ────────────────────────────────────── */
const iconMap = { FaRobot, FaSearch, FaCode, FaPalette, FaPen, FaVideo }

/* ── Per-service extra details ───────────────────── */
const serviceDetails = {
  'ai-digital-marketing': {
    tagline: 'Smarter Marketing. Better ROI.',
    longDesc: 'Our AI Digital Marketing service combines machine learning, automation, and data analytics to supercharge your campaigns. From social media management to PPC, email funnels to lead generation — we run every channel with precision and intelligence.',
    benefits: ['Higher ROAS on every ad spend', 'AI-powered audience targeting', 'Real-time campaign optimisation', 'Automated lead nurturing funnels'],
    process: ['Audience & competitor research', 'AI campaign strategy build', 'Creative & copy production', 'Launch, test & optimise', 'Monthly performance reports'],
  },
  'seo': {
    tagline: 'Rank Higher. Get Found. Grow Faster.',
    longDesc: 'From on-page and technical SEO to local optimisation, AEO and GEO — our full-spectrum SEO service ensures your business dominates search engines and AI-generated results alike. Every strategy is built on data, not guesswork.',
    benefits: ['Page-1 Google rankings', 'AEO for featured snippets & voice', 'GEO for ChatGPT & AI search', 'Technical audits & Core Web Vitals'],
    process: ['Full SEO audit', 'Keyword & competitor mapping', 'On-page & technical fixes', 'Link building & content', 'Monthly ranking reports'],
  },
  'website-development': {
    tagline: 'Fast. Beautiful. Built to Convert.',
    longDesc: 'We build high-performance websites on WordPress, Shopify, React, and all major CMS platforms. Every site is mobile-first, SEO-ready, blazing fast, and designed to convert visitors into customers from day one.',
    benefits: ['Mobile-first responsive design', 'SEO-optimised from launch', 'Lightning-fast page speeds', 'CMS-powered easy management'],
    process: ['Discovery & wireframing', 'UI/UX design mockups', 'Development & integrations', 'QA testing & SEO setup', 'Launch & post-launch support'],
  },
  'design': {
    tagline: 'Design That Makes People Stop Scrolling.',
    longDesc: 'Your brand is your first impression. Our design team creates stunning visual identities, UI/UX experiences, social media graphics, and brand systems that communicate your value and captivate your audience across every touchpoint.',
    benefits: ['Memorable brand identity systems', 'Conversion-focused UI/UX', 'Consistent visual language', 'Social-ready design assets'],
    process: ['Brand discovery session', 'Concept & mood board', 'Design production', 'Revision rounds', 'Final file delivery'],
  },
  'content': {
    tagline: 'Content That Ranks, Engages & Converts.',
    longDesc: 'Our SEO content writers produce high-quality blog posts, website copy, product descriptions, and thought leadership articles that rank on Google, engage your audience, and turn readers into paying customers.',
    benefits: ['SEO-optimised for target keywords', 'E-E-A-T compliant writing', 'AEO-structured for answer boxes', 'High-converting website copy'],
    process: ['Keyword & topic research', 'Content brief creation', 'Expert writing & editing', 'SEO optimisation & formatting', 'Delivery & publishing'],
  },
  'video': {
    tagline: 'Video Content That Stops the Scroll.',
    longDesc: 'Our video team produces scroll-stopping Reels, TikToks, YouTube videos, and short-form content that builds brand awareness, drives engagement, and converts viewers into followers and customers.',
    benefits: ['Platform-optimised formats', 'Trending hooks & storytelling', 'Captions & graphic overlays', 'Fast turnaround times'],
    process: ['Creative brief & script', 'Raw footage review', 'Edit & motion graphics', 'Platform formatting', 'Delivery & revisions'],
  },
}

/* ── Reusable badge ──────────────────────────────── */
function SectionBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-widest uppercase text-brand-green border border-brand-green/30 bg-brand-green/10 mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
      {children}
    </span>
  )
}

/* ── Expanded service panel ──────────────────────── */
function ServicePanel({ service }) {
  const Icon = iconMap[service.icon] || FaRobot
  const details = serviceDetails[service.slug] || {}

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className="grid lg:grid-cols-2 gap-10 mt-10"
    >
      {/* Left — description + benefits */}
      <div>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
            style={{ background: `${service.color}18`, border: `1px solid ${service.color}30` }}>
            <Icon size={26} style={{ color: service.color }} />
          </div>
          <div>
            <h3 className="font-heading font-bold text-white text-xl">{service.title}</h3>
            <p className="text-brand-green text-sm font-body italic">{details.tagline}</p>
          </div>
        </div>
        <p className="text-gray-400 font-body text-sm leading-relaxed mb-6">{details.longDesc}</p>

        {/* Benefits */}
        <h4 className="font-heading font-semibold text-white text-sm mb-3 uppercase tracking-wide">Key Benefits</h4>
        <ul className="space-y-2 mb-6">
          {(details.benefits || []).map(b => (
            <li key={b} className="flex items-center gap-2 text-sm text-gray-300 font-body">
              <FaCheckCircle className="text-brand-green shrink-0" /> {b}
            </li>
          ))}
        </ul>

        <Link to={`/services/${service.slug}`}
          className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-7 py-3 rounded-full hover:shadow-brand hover:scale-105 transition-all text-sm">
          Full Service Details <FaArrowRight />
        </Link>
      </div>

      {/* Right — sub-services + process */}
      <div className="space-y-6">
        {/* Sub-services */}
        <div className="glass-card p-6">
          <h4 className="font-heading font-semibold text-white text-sm mb-4 uppercase tracking-wide">What's Included</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {service.subServices.map(sub => (
              <Link key={sub.slug} to={`/services/${sub.slug}`}
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-brand-green transition-colors py-1.5 group">
                <FaChevronRight className="text-xs text-brand-green/40 group-hover:text-brand-green transition-colors" />
                {sub.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Process */}
        <div className="glass-card p-6">
          <h4 className="font-heading font-semibold text-white text-sm mb-4 uppercase tracking-wide">Our Process</h4>
          <ol className="space-y-2">
            {(details.process || []).map((step, i) => (
              <li key={step} className="flex items-center gap-3 text-sm font-body">
                <span className="w-6 h-6 rounded-full gradient-bg flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {i + 1}
                </span>
                <span className="text-gray-300">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </motion.div>
  )
}

/* ── Main Page ───────────────────────────────────── */
export default function Services() {
  const [activeTab, setActiveTab] = useState(serviceCategories[0].id)
  const activeService = serviceCategories.find(s => s.id === activeTab)

  return (
    <>
      <Helmet>
        <title>Our Services — AI Digital Marketing, SEO, Web Dev & More | NovaPulseMedia</title>
        <meta name="description" content="NovaPulseMedia offers AI digital marketing, SEO, AEO, GEO, web development, UI/UX design, content writing, and video editing services worldwide. Get a free quote today." />
        <meta name="keywords" content="digital marketing services, SEO services, web development, social media marketing, Google Ads, content writing, brand design, video editing agency" />
        <link rel="canonical" href="https://novapulsemedia.com.pk/services" />
        <meta property="og:title" content="Our Services — NovaPulseMedia" />
        <meta property="og:description" content="Full-suite digital marketing services: SEO, AI Marketing, Web Development, Design, Content & Video. Serving businesses worldwide." />
        <meta property="og:url" content="https://novapulsemedia.com.pk/services" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(servicesPageSchema)}</script>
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
            <SectionBadge>What We Offer</SectionBadge>
            <h1 className="font-heading font-bold text-4xl lg:text-6xl text-white mb-5 leading-tight">
              Full-Suite <span className="gradient-text">Digital Services</span><br />For Every Business
            </h1>
            <p className="text-gray-400 text-lg font-body max-w-2xl mx-auto mb-8 leading-relaxed">
              From AI-powered marketing campaigns to custom website development and brand design — everything your business needs to dominate the digital landscape, all under one roof.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-8 py-3.5 rounded-full hover:shadow-brand hover:scale-105 transition-all">
                Get Free Consultation <FaArrowRight />
              </Link>
              <a href="#services-tabs" className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-8 py-3.5 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all">
                Explore Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Quick overview cards ── */}
      <section className="py-14 bg-brand-navyMid border-y border-brand-green/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {serviceCategories.map((s, i) => {
            const Icon = iconMap[s.icon] || FaRobot
            return (
              <motion.button key={s.id}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                onClick={() => {
                  setActiveTab(s.id)
                  document.getElementById('services-tabs')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className={`flex flex-col items-center gap-3 p-4 rounded-2xl border transition-all text-center group ${activeTab === s.id ? 'border-brand-green/60 bg-brand-green/10' : 'border-white/5 bg-white/3 hover:border-brand-green/30 hover:bg-brand-green/5'}`}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}>
                  <Icon size={18} style={{ color: s.color }} />
                </div>
                <span className="text-xs font-heading font-semibold text-gray-300 leading-tight">{s.title}</span>
              </motion.button>
            )
          })}
        </div>
      </section>

      {/* ── Tabbed service explorer ── */}
      <section id="services-tabs" className="section-padding bg-brand-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionBadge>Explore Services</SectionBadge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
              Choose Your <span className="gradient-text">Growth Service</span>
            </h2>
            <p className="text-gray-400 mt-3 font-body max-w-xl mx-auto">Click any service category to explore what we offer, how we work, and what results you can expect.</p>
          </div>

          {/* Tab buttons */}
          <div className="flex flex-wrap gap-3 justify-center mb-8">
            {serviceCategories.map(s => {
              const Icon = iconMap[s.icon] || FaRobot
              return (
                <button key={s.id} onClick={() => setActiveTab(s.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-heading font-semibold border transition-all ${activeTab === s.id ? 'gradient-bg text-white border-transparent shadow-brand' : 'border-white/10 text-gray-400 hover:border-brand-green/40 hover:text-white bg-white/3'}`}>
                  <Icon size={14} style={{ color: activeTab === s.id ? 'white' : s.color }} />
                  {s.title}
                </button>
              )
            })}
          </div>

          {/* Panel */}
          <div className="glass-card p-8 lg:p-10 min-h-[400px]">
            <AnimatePresence mode="wait">
              {activeService && (
                <ServicePanel key={activeService.id} service={activeService} />
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── All services grid ── */}
      <section className="section-padding bg-brand-navyMid">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionBadge>All Services</SectionBadge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
              Every Service We <span className="gradient-text">Offer</span>
            </h2>
            <p className="text-gray-400 mt-3 font-body max-w-xl mx-auto">A complete look at every specialised service available — click any card to learn more.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCategories.map((service, i) => {
              const Icon = iconMap[service.icon] || FaRobot
              return (
                <motion.div key={service.id}
                  initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="group glass-card p-7 hover:border-brand-green/40 transition-all duration-300">
                  <div className="flex items-start justify-between mb-5">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform"
                      style={{ background: `${service.color}18`, border: `1px solid ${service.color}30` }}>
                      <Icon size={24} style={{ color: service.color }} />
                    </div>
                    <span className="text-xs font-heading text-gray-500 border border-white/10 px-3 py-1 rounded-full">
                      {service.subServices.length} services
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-white text-lg mb-2 group-hover:text-brand-green transition-colors">{service.title}</h3>
                  <p className="text-gray-400 text-sm font-body leading-relaxed mb-5">{service.shortDesc}</p>

                  {/* Sub-service pills */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {service.subServices.slice(0, 4).map(sub => (
                      <span key={sub.slug} className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-gray-400 border border-white/8 hover:border-brand-green/30 hover:text-brand-green transition-colors cursor-default">
                        {sub.title}
                      </span>
                    ))}
                    {service.subServices.length > 4 && (
                      <span className="text-xs px-2.5 py-1 rounded-full bg-brand-green/10 text-brand-green border border-brand-green/20">
                        +{service.subServices.length - 4} more
                      </span>
                    )}
                  </div>

                  <Link to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 text-brand-green text-sm font-heading font-semibold group-hover:gap-3 transition-all">
                    View Full Service <FaArrowRight className="text-xs" />
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Why choose us strip ── */}
      <section className="py-14 bg-brand-navy border-y border-brand-green/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: '🤖', label: 'AI-Powered', desc: 'Every campaign backed by AI' },
              { icon: '📊', label: 'Data-Driven', desc: 'Decisions based on real data' },
              { icon: '🌍', label: 'Global Reach', desc: 'Serving clients worldwide' },
              { icon: '📈', label: 'Proven ROI',  desc: '200+ successful projects' },
            ].map((item, i) => (
              <motion.div key={item.label}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}>
                <div className="text-3xl mb-2">{item.icon}</div>
                <p className="font-heading font-bold text-white text-base">{item.label}</p>
                <p className="text-gray-500 text-sm font-body mt-1">{item.desc}</p>
              </motion.div>
            ))}
          </div>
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
            <SectionBadge>Get Started Today</SectionBadge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white mb-4">
              Not Sure Which Service<br />
              <span className="gradient-text">You Need?</span>
            </h2>
            <p className="text-gray-400 font-body mb-8 leading-relaxed">
              Book a free consultation and our experts will analyse your business, understand your goals, and recommend the exact services that will drive the most growth for you.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-10 py-4 rounded-full hover:shadow-brand hover:scale-105 transition-all text-base">
                Book Free Consultation <FaArrowRight />
              </Link>
              <Link to="/portfolio" className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-8 py-4 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all text-base">
                See Our Results
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}