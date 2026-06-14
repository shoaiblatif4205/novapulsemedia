import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {
  FaArrowRight, FaBriefcase, FaMapMarkerAlt, FaClock,
  FaUsers, FaTimes, FaCheckCircle, FaPaperPlane, FaEnvelope
} from 'react-icons/fa'
import { openPositions } from '../data/careers'
import { organizationSchema } from '../utils/seo'

/* ── Schema ─────────────────────────────────────── */
const jobPostingSchemas = openPositions.map(job => ({
  "@context": "https://schema.org",
  "@type": "JobPosting",
  "title": job.title,
  "description": job.description,
  "employmentType": job.type.includes('Part') ? 'PART_TIME' : 'FULL_TIME',
  "jobLocation": { "@type": "Place", "address": { "@type": "PostalAddress", "addressCountry": "PK", "addressLocality": "Lahore" } },
  "hiringOrganization": { "@type": "Organization", "name": "NovaPulseMedia", "sameAs": "https://novapulsemedia.com.pk" },
  "experienceRequirements": job.experience,
  "datePosted": "2025-01-01",
}))

/* ── Perks ───────────────────────────────────────── */
const perks = [
  { icon: '🌍', title: 'Remote-Friendly',    desc: 'Work from anywhere — most roles are fully remote or hybrid.' },
  { icon: '📈', title: 'Growth Opportunity', desc: 'Fast-growing agency with clear career progression paths.' },
  { icon: '🤖', title: 'AI-First Culture',   desc: 'Work with cutting-edge AI tools and stay ahead of the curve.' },
  { icon: '💰', title: 'Competitive Pay',    desc: 'Market-competitive salaries reviewed regularly.' },
  { icon: '🎓', title: 'Learning Budget',    desc: 'Access to courses, certifications, and industry conferences.' },
  { icon: '🤝', title: 'Great Team',         desc: 'Collaborative, supportive team that celebrates wins together.' },
]

const deptColors = {
  SEO: '#42C48B', Marketing: '#3B82F6', Development: '#8B5CF6',
  Content: '#F59E0B', Design: '#EC4899', Video: '#EF4444',
}

function SectionBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-widest uppercase text-brand-green border border-brand-green/30 bg-brand-green/10 mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
      {children}
    </span>
  )
}

/* ── Apply Modal ─────────────────────────────────── */
function ApplyModal({ job, onClose }) {
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const [submitted, setSubmitted] = useState(false)

  const onSubmit = (data) => {
    console.log('Application:', { job: job.title, ...data })
    setSubmitted(true)
    setTimeout(() => { reset(); onClose() }, 3000)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ duration: 0.3 }}
        className="glass-card-dark w-full max-w-lg border border-brand-green/20 rounded-3xl overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-start justify-between p-6 border-b border-white/10">
          <div>
            <span className="text-brand-green text-xs font-heading font-semibold uppercase tracking-wide">Apply Now</span>
            <h3 className="font-heading font-bold text-white text-xl mt-1">{job.title}</h3>
            <p className="text-gray-400 text-sm font-body">{job.department} · {job.type}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-white/30 transition-all shrink-0">
            <FaTimes size={12} />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center">
            <div className="text-5xl mb-4">🎉</div>
            <h4 className="font-heading font-bold text-white text-xl mb-2">Application Sent!</h4>
            <p className="text-gray-400 font-body text-sm">Thank you for applying. We will review your application and get back to you within 3–5 business days.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
            {/* Name */}
            <div>
              <label className="block text-xs font-heading font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">Full Name *</label>
              <input {...register('name', { required: 'Name is required' })}
                placeholder="Your full name"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-body placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors" />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-heading font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">Email Address *</label>
              <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })}
                type="email" placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-body placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors" />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-xs font-heading font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">Phone Number</label>
              <input {...register('phone')}
                placeholder="+92 300 0000000"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-body placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors" />
            </div>

            {/* Portfolio / LinkedIn */}
            <div>
              <label className="block text-xs font-heading font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">Portfolio / LinkedIn URL</label>
              <input {...register('portfolio')}
                placeholder="https://your-portfolio.com"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-body placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors" />
            </div>

            {/* Cover letter */}
            <div>
              <label className="block text-xs font-heading font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">Why do you want to join NovaPulseMedia? *</label>
              <textarea {...register('coverLetter', { required: 'Please write a short message' })}
                rows={4} placeholder="Tell us about yourself and why you are a great fit..."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-body placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors resize-none" />
              {errors.coverLetter && <p className="text-red-400 text-xs mt-1">{errors.coverLetter.message}</p>}
            </div>

            {/* Email note */}
            <p className="text-gray-500 text-xs font-body flex items-center gap-2">
              <FaEnvelope className="text-brand-green shrink-0" />
              You can also send your CV directly to <a href="mailto:info@novapulsemedia.com.pk" className="text-brand-green hover:underline">info@novapulsemedia.com.pk</a>
            </p>

            <button type="submit"
              className="w-full gradient-bg text-white font-heading font-semibold py-3.5 rounded-xl hover:shadow-brand hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
              <FaPaperPlane /> Submit Application
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  )
}

/* ── Main Page ───────────────────────────────────── */
export default function Career() {
  const [selectedJob, setSelectedJob] = useState(null)
  const [applyJob, setApplyJob] = useState(null)

  return (
    <>
      <Helmet>
        <title>Careers at NovaPulseMedia — Join Our Growing Team</title>
        <meta name="description" content="Join NovaPulseMedia — we are hiring SEO specialists, social media managers, React developers, and content writers. Remote-friendly, competitive pay, great culture." />
        <meta name="keywords" content="NovaPulseMedia careers, digital marketing jobs, SEO jobs Pakistan, remote marketing jobs, React developer jobs Lahore" />
        <link rel="canonical" href="https://novapulsemedia.com.pk/career" />
        <meta property="og:title" content="Careers — NovaPulseMedia" />
        <meta property="og:description" content="Join our growing team of digital marketing experts. Remote-friendly roles in SEO, marketing, development, and content." />
        <meta property="og:url" content="https://novapulsemedia.com.pk/career" />
        {jobPostingSchemas.map((schema, i) => (
          <script key={i} type="application/ld+json">{JSON.stringify(schema)}</script>
        ))}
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
            <SectionBadge>We Are Hiring</SectionBadge>
            <h1 className="font-heading font-bold text-4xl lg:text-6xl text-white mb-5 leading-tight">
              Build Your Career at<br />
              <span className="gradient-text">NovaPulseMedia</span>
            </h1>
            <p className="text-gray-400 text-lg font-body max-w-2xl mx-auto leading-relaxed mb-8">
              Join a fast-growing AI-powered digital marketing agency where your skills are valued, your growth is prioritised, and your work makes a real impact for businesses worldwide.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="#open-positions"
                className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-8 py-3.5 rounded-full hover:shadow-brand hover:scale-105 transition-all">
                View Open Positions <FaArrowRight />
              </a>
              <a href="mailto:info@novapulsemedia.com.pk"
                className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-8 py-3.5 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all">
                <FaEnvelope /> Email Your CV
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Perks ── */}
      <section className="section-padding bg-brand-navyMid">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionBadge>Why Join Us</SectionBadge>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white">
              Perks & <span className="gradient-text">Benefits</span>
            </h2>
            <p className="text-gray-400 mt-3 font-body max-w-xl mx-auto">We believe great work comes from happy, motivated people. Here is what we offer.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {perks.map((perk, i) => (
              <motion.div key={perk.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-card p-6 hover:border-brand-green/30 transition-all">
                <div className="text-3xl mb-4">{perk.icon}</div>
                <h3 className="font-heading font-bold text-white text-base mb-1">{perk.title}</h3>
                <p className="text-gray-400 text-sm font-body leading-relaxed">{perk.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Open Positions ── */}
      <section id="open-positions" className="section-padding bg-brand-navy">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionBadge>Open Roles</SectionBadge>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white">
              Current <span className="gradient-text">Open Positions</span>
            </h2>
            <p className="text-gray-400 mt-3 font-body">
              <span className="text-brand-green font-semibold">{openPositions.length} positions</span> currently open — apply now or email your CV to{' '}
              <a href="mailto:info@novapulsemedia.com.pk" className="text-brand-green hover:underline">info@novapulsemedia.com.pk</a>
            </p>
          </div>

          <div className="space-y-4">
            {openPositions.map((job, i) => {
              const isOpen = selectedJob === job.id
              const color = deptColors[job.department] || '#42C48B'
              return (
                <motion.div key={job.id}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                  className={`glass-card transition-all duration-300 overflow-hidden ${isOpen ? 'border-brand-green/50' : 'hover:border-brand-green/20'}`}>

                  {/* Job header — always visible */}
                  <button onClick={() => setSelectedJob(isOpen ? null : job.id)}
                    className="w-full flex flex-wrap items-center gap-4 p-6 text-left">
                    {/* Dept icon */}
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                      <FaBriefcase style={{ color }} size={18} />
                    </div>

                    {/* Title + meta */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-heading font-bold text-white text-lg">{job.title}</h3>
                      <div className="flex flex-wrap gap-3 mt-1">
                        <span className="flex items-center gap-1 text-xs text-gray-400 font-body">
                          <FaUsers className="text-brand-green text-[10px]" /> {job.department}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-gray-400 font-body">
                          <FaClock className="text-brand-green text-[10px]" /> {job.type}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-gray-400 font-body">
                          <FaMapMarkerAlt className="text-brand-green text-[10px]" /> {job.location}
                        </span>
                      </div>
                    </div>

                    {/* Badges + toggle */}
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="px-3 py-1 rounded-full text-xs font-heading font-semibold bg-brand-green/10 border border-brand-green/20 text-brand-green">
                        {job.experience}
                      </span>
                      <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all ${isOpen ? 'gradient-bg border-transparent' : 'border-white/20 text-gray-400'}`}>
                        <span className="text-white text-xs font-bold">{isOpen ? '−' : '+'}</span>
                      </div>
                    </div>
                  </button>

                  {/* Expanded details */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}>
                        <div className="px-6 pb-6 border-t border-white/10 pt-5 grid md:grid-cols-2 gap-6">
                          {/* Description */}
                          <div>
                            <h4 className="font-heading font-semibold text-white text-sm mb-2 uppercase tracking-wide">About the Role</h4>
                            <p className="text-gray-400 font-body text-sm leading-relaxed">{job.description}</p>
                          </div>

                          {/* Requirements */}
                          <div>
                            <h4 className="font-heading font-semibold text-white text-sm mb-3 uppercase tracking-wide">Requirements</h4>
                            <ul className="space-y-2">
                              {job.requirements.map(req => (
                                <li key={req} className="flex items-start gap-2 text-sm text-gray-300 font-body">
                                  <FaCheckCircle className="text-brand-green text-xs mt-0.5 shrink-0" /> {req}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Apply buttons */}
                        <div className="px-6 pb-6 flex flex-wrap gap-3">
                          <button onClick={() => setApplyJob(job)}
                            className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-7 py-3 rounded-full hover:shadow-brand hover:scale-105 transition-all text-sm">
                            Apply Now <FaArrowRight />
                          </button>
                          <a href={`mailto:info@novapulsemedia.com.pk?subject=Application: ${job.title}`}
                            className="inline-flex items-center gap-2 border border-brand-green/40 text-brand-green font-heading font-semibold px-6 py-3 rounded-full hover:bg-brand-green/10 transition-all text-sm">
                            <FaEnvelope /> Email CV
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>

          {/* General application */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 glass-card p-7 border-brand-green/20 text-center">
            <div className="text-3xl mb-3">📩</div>
            <h3 className="font-heading font-bold text-white text-lg mb-2">Don't See Your Role?</h3>
            <p className="text-gray-400 font-body text-sm mb-5 leading-relaxed">
              We are always open to talented people. Send us your CV and portfolio — if you are a great fit, we will be in touch.
            </p>
            <a href="mailto:info@novapulsemedia.com.pk?subject=General Application — NovaPulseMedia"
              className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-8 py-3 rounded-full hover:shadow-brand hover:scale-105 transition-all text-sm">
              <FaEnvelope /> Send Open Application
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-brand-navyMid relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-brand-green/8 blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <SectionBadge>Get in Touch</SectionBadge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white mb-4">
              Questions About <span className="gradient-text">Joining Us?</span>
            </h2>
            <p className="text-gray-400 font-body mb-8">Reach out to us anytime — we are happy to answer questions about our culture, roles, or the application process.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact"
                className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-10 py-4 rounded-full hover:shadow-brand hover:scale-105 transition-all text-base">
                Contact Us <FaArrowRight />
              </Link>
              <Link to="/team"
                className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-8 py-4 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all text-base">
                Meet the Team
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Apply Modal */}
      <AnimatePresence>
        {applyJob && <ApplyModal job={applyJob} onClose={() => setApplyJob(null)} />}
      </AnimatePresence>
    </>
  )
}