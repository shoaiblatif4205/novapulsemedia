import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { FaArrowRight, FaArrowLeft, FaChevronRight, FaExternalLinkAlt, FaClock, FaIndustry, FaTools } from 'react-icons/fa'
import { portfolioProjects, getProjectBySlug } from '../data/portfolio'

function SectionBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-widest uppercase text-brand-green border border-brand-green/30 bg-brand-green/10 mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
      {children}
    </span>
  )
}

export default function ProjectSingle() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  if (!project) return <Navigate to="/portfolio" replace />

  const others = portfolioProjects.filter(p => p.slug !== slug && p.category === project.category).slice(0, 3)
  const fallbackOthers = portfolioProjects.filter(p => p.slug !== slug).slice(0, 3)
  const relatedProjects = others.length >= 2 ? others : fallbackOthers

  return (
    <>
      <Helmet>
        <title>{project.title} Case Study — NovaPulseMedia Portfolio</title>
        <meta name="description" content={`${project.shortDesc} — See the full case study, results, and technologies used by NovaPulseMedia.`} />
        <link rel="canonical" href={`https://novapulsemedia.com.pk/portfolio/${slug}`} />
        <meta property="og:title" content={`${project.title} — NovaPulseMedia Case Study`} />
        <meta property="og:description" content={project.shortDesc} />
        <meta property="og:image" content={project.image} />
        <meta property="og:url" content={`https://novapulsemedia.com.pk/portfolio/${slug}`} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "name": project.title,
          "description": project.fullDesc,
          "url": `https://novapulsemedia.com.pk/portfolio/${slug}`,
          "image": project.image,
          "genre": project.category,
          "creator": { "@type": "Organization", "name": "NovaPulseMedia" },
          "about": project.industry,
        })}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative pt-28 pb-0 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-brand-green/6 blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 pb-0">
          {/* Breadcrumb */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-sm text-gray-500 font-body mb-8 flex-wrap">
            <Link to="/" className="hover:text-brand-green transition-colors">Home</Link>
            <FaChevronRight className="text-xs" />
            <Link to="/portfolio" className="hover:text-brand-green transition-colors">Portfolio</Link>
            <FaChevronRight className="text-xs" />
            <span className="text-brand-green">{project.title}</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start pb-16">
            {/* Left */}
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex flex-wrap gap-2 mb-5">
                <span className="px-3 py-1 rounded-full text-xs font-heading font-semibold bg-brand-green/15 border border-brand-green/30 text-brand-green">{project.category}</span>
                <span className="px-3 py-1 rounded-full text-xs font-heading font-semibold bg-white/5 border border-white/10 text-gray-400">{project.industry}</span>
              </div>
              <h1 className="font-heading font-bold text-3xl lg:text-5xl text-white mb-4 leading-tight">{project.title}</h1>
              <p className="text-gray-400 font-body text-lg leading-relaxed mb-8">{project.shortDesc}</p>

              {/* Meta info */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="glass-card p-4">
                  <div className="flex items-center gap-2 text-brand-green text-xs mb-1 font-heading font-semibold uppercase tracking-wide"><FaIndustry className="text-[10px]" /> Client</div>
                  <p className="text-white text-sm font-body">{project.client}</p>
                </div>
                <div className="glass-card p-4">
                  <div className="flex items-center gap-2 text-brand-green text-xs mb-1 font-heading font-semibold uppercase tracking-wide"><FaClock className="text-[10px]" /> Duration</div>
                  <p className="text-white text-sm font-body">{project.duration}</p>
                </div>
                <div className="glass-card p-4">
                  <div className="flex items-center gap-2 text-brand-green text-xs mb-1 font-heading font-semibold uppercase tracking-wide"><FaTools className="text-[10px]" /> Category</div>
                  <p className="text-white text-sm font-body">{project.category}</p>
                </div>
                <div className="glass-card p-4">
                  <div className="flex items-center gap-2 text-brand-green text-xs mb-1 font-heading font-semibold uppercase tracking-wide">🏭 Industry</div>
                  <p className="text-white text-sm font-body">{project.industry}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-8 py-3.5 rounded-full hover:shadow-brand hover:scale-105 transition-all">
                  Start Similar Project <FaArrowRight />
                </Link>
                <Link to="/portfolio" className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-6 py-3.5 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all">
                  <FaArrowLeft className="text-sm" /> Portfolio
                </Link>
              </div>
            </motion.div>

            {/* Right — image */}
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <div className="relative rounded-3xl overflow-hidden shadow-brand-lg">
                <img src={project.image} alt={project.title} className="w-full h-[420px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/40 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-12 bg-brand-navyMid border-y border-brand-green/10">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-heading font-semibold tracking-widest uppercase text-gray-500 mb-6">Project Results</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {project.results.map((result, i) => (
              <motion.div key={result} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass-card p-6 text-center hover:border-brand-green/40 transition-all">
                <div className="font-heading font-bold text-2xl gradient-text mb-1">{result.split(' ').slice(0, 1).join(' ')}</div>
                <div className="text-gray-300 text-sm font-body">{result.split(' ').slice(1).join(' ')}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project details */}
      <section className="section-padding bg-brand-navy">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-10">
          {/* Description */}
          <div className="lg:col-span-2">
            <SectionBadge>Case Study</SectionBadge>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white mb-4">Project <span className="gradient-text">Overview</span></h2>
            <p className="text-gray-400 font-body text-sm leading-relaxed mb-6">{project.fullDesc}</p>
            <p className="text-gray-400 font-body text-sm leading-relaxed">
              This project demonstrates NovaPulseMedia's ability to deliver comprehensive, results-driven digital solutions tailored to the unique challenges of the {project.industry} industry. Our team combined strategic planning, creative execution, and data-driven optimisation to achieve the outcomes that exceeded the client's expectations.
            </p>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Technologies */}
            <div className="glass-card p-6">
              <h3 className="font-heading font-semibold text-white text-sm mb-4 uppercase tracking-wide">Technologies Used</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map(tech => (
                  <span key={tech} className="px-3 py-1.5 rounded-full text-xs font-body bg-brand-green/10 text-brand-green border border-brand-green/20">{tech}</span>
                ))}
              </div>
            </div>

            {/* Tags */}
            <div className="glass-card p-6">
              <h3 className="font-heading font-semibold text-white text-sm mb-4 uppercase tracking-wide">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="px-3 py-1.5 rounded-full text-xs font-body bg-white/5 text-gray-400 border border-white/10">{tag}</span>
                ))}
              </div>
            </div>

            {/* CTA card */}
            <div className="glass-card p-6 border-brand-green/20">
              <p className="font-heading font-bold text-white text-base mb-2">Want Similar Results?</p>
              <p className="text-gray-400 text-sm font-body mb-4">Let's discuss your project and build a custom strategy.</p>
              <Link to="/contact" className="block text-center gradient-bg text-white font-heading font-semibold py-3 rounded-full hover:shadow-brand transition-all text-sm">
                Get Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Related projects */}
      <section className="section-padding bg-brand-navyMid">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <SectionBadge>More Work</SectionBadge>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white">Related <span className="gradient-text">Projects</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {relatedProjects.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -5 }} className="group glass-card overflow-hidden hover:border-brand-green/40 transition-all">
                <div className="relative h-44 overflow-hidden">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-heading font-semibold bg-brand-green/20 border border-brand-green/30 text-brand-green">{p.category}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-white text-base mb-1 group-hover:text-brand-green transition-colors">{p.title}</h3>
                  <p className="text-gray-400 text-xs font-body mb-3 line-clamp-2">{p.shortDesc}</p>
                  <Link to={`/portfolio/${p.slug}`} className="inline-flex items-center gap-1.5 text-brand-green text-xs font-heading font-semibold group-hover:gap-2.5 transition-all">
                    View Case Study <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/portfolio" className="inline-flex items-center gap-2 border-2 border-brand-green text-brand-green font-heading font-semibold px-8 py-3.5 rounded-full hover:bg-brand-green hover:text-white transition-all">
              View All Projects <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}