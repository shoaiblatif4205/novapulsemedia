import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { FaArrowRight, FaHome, FaArrowLeft, FaSearch } from 'react-icons/fa'

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact Us', to: '/contact' },
]

export default function NotFound() {
  const navigate = useNavigate()

  return (
    <>
      <Helmet>
        <title>404 — Page Not Found | NovaPulseMedia</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <section className="relative min-h-screen flex items-center justify-center bg-brand-navy overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-green/8 blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-brand-dark/8 blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: 'linear-gradient(rgba(66,196,139,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(66,196,139,0.3) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>

        {/* Floating shapes */}
        <motion.div animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-24 right-20 w-14 h-14 rounded-2xl border border-brand-green/20 bg-brand-green/5 hidden lg:block" />
        <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-32 left-16 w-8 h-8 rounded-full border border-brand-green/30 bg-brand-green/5 hidden lg:block" />

        <div className="relative max-w-3xl mx-auto px-6 text-center">
          {/* 404 number */}
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
            <div className="relative inline-block mb-6">
              <span className="font-heading font-bold text-[150px] lg:text-[200px] leading-none gradient-text opacity-20 select-none">
                404
              </span>
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-6xl lg:text-8xl">
                  🔍
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-widest uppercase text-brand-green border border-brand-green/30 bg-brand-green/10 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
              Page Not Found
            </span>
            <h1 className="font-heading font-bold text-3xl lg:text-5xl text-white mb-4 leading-tight">
              Oops! This Page<br />
              <span className="gradient-text">Doesn't Exist</span>
            </h1>
            <p className="text-gray-400 font-body text-lg leading-relaxed mb-8 max-w-xl mx-auto">
              The page you are looking for may have been moved, deleted, or never existed. Let's get you back on track.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 justify-center mb-12">
              <Link to="/"
                className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-8 py-3.5 rounded-full hover:shadow-brand hover:scale-105 transition-all">
                <FaHome /> Back to Home
              </Link>
              <button onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-8 py-3.5 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all">
                <FaArrowLeft /> Go Back
              </button>
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
            <p className="text-gray-500 text-sm font-body mb-4 uppercase tracking-widest">Or explore these pages</p>
            <div className="flex flex-wrap gap-3 justify-center">
              {quickLinks.map((link, i) => (
                <motion.div key={link.to} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}>
                  <Link to={link.to}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-body text-gray-400 border border-white/10 hover:border-brand-green/40 hover:text-brand-green hover:bg-brand-green/5 transition-all">
                    {link.label} <FaArrowRight className="text-[10px]" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}