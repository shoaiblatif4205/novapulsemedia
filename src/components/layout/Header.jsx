import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaChevronDown, FaPhone, FaEnvelope } from 'react-icons/fa'
import { serviceCategories } from '../../data/services'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services', hasDropdown: true },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Blog', to: '/blog' },
  { label: 'Team', to: '/team' },
  { label: 'Career', to: '/career' },
  { label: 'Contact', to: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMobileOpen(false) }, [location])

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-brand-navyMid border-b border-white/5 text-xs text-gray-400">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <a href="mailto:info@novapulsemedia.com.pk" className="flex items-center gap-2 hover:text-brand-green transition-colors">
              <FaEnvelope className="text-brand-green" /> info@novapulsemedia.com.pk
            </a>
            <a href="tel:+923319102000" className="flex items-center gap-2 hover:text-brand-green transition-colors">
              <FaPhone className="text-brand-green" /> +92 331 9102000
            </a>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-gray-500">Follow Us:</span>
            {[
              { label: 'FB', url: 'https://web.facebook.com/novapulsemediainfo' },
              { label: 'IG', url: 'https://www.instagram.com/novapulse_media/' },
              { label: 'LI', url: 'https://www.linkedin.com/company/novapulsemedia/' },
              { label: 'YT', url: 'https://www.youtube.com/@NovaPulseMedia' },
            ].map(s => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer"
                className="text-gray-400 hover:text-brand-green transition-colors font-semibold">{s.label}</a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-brand-navy/95 backdrop-blur-xl shadow-glass border-b border-brand-green/10' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <img src="/assets/logo.png" alt="NovaPulseMedia Logo" className="w-10 h-10 group-hover:scale-110 transition-transform" />
            <div>
              <span className="font-heading font-bold text-xl text-white">NovaPulse<span className="gradient-text">Media</span></span>
              <p className="text-[10px] text-gray-400 tracking-wider hidden sm:block">Pulse of the Digital Future</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              link.hasDropdown ? (
                <div key={link.label} className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}>
                  <button className="flex items-center gap-1 px-4 py-2 text-sm font-body font-medium text-gray-300 hover:text-brand-green transition-colors rounded-lg hover:bg-white/5">
                    {link.label} <FaChevronDown className={`text-xs transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 w-72 glass-card-dark border border-brand-green/20 rounded-2xl p-4 shadow-brand-lg"
                      >
                        {serviceCategories.map(s => (
                          <Link key={s.id} to={`/services/${s.slug}`}
                            className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-brand-green/10 transition-colors group/item">
                            <span className="w-2 h-2 rounded-full bg-brand-green/50 group-hover/item:bg-brand-green transition-colors"></span>
                            <span className="text-sm text-gray-300 group-hover/item:text-white transition-colors">{s.title}</span>
                          </Link>
                        ))}
                        <div className="mt-3 pt-3 border-t border-white/10">
                          <Link to="/services" className="flex items-center gap-2 text-brand-green text-sm font-semibold hover:underline">
                            View All Services →
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink key={link.label} to={link.to}
                  className={({ isActive }) =>
                    `px-4 py-2 text-sm font-body font-medium rounded-lg transition-colors ${isActive ? 'text-brand-green bg-brand-green/10' : 'text-gray-300 hover:text-brand-green hover:bg-white/5'}`
                  }>
                  {link.label}
                </NavLink>
              )
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/contact"
              className="gradient-bg text-white text-sm font-heading font-semibold px-6 py-2.5 rounded-full hover:shadow-brand transition-all hover:scale-105">
              Get Free Consultation
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors">
            {mobileOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-brand-navyMid border-t border-brand-green/10 overflow-hidden">
              <div className="px-6 py-4 space-y-1">
                {navLinks.map(link => (
                  <NavLink key={link.label} to={link.to}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive ? 'text-brand-green bg-brand-green/10' : 'text-gray-300 hover:text-white hover:bg-white/5'}`
                    }>
                    {link.label}
                  </NavLink>
                ))}
                <div className="pt-3">
                  <Link to="/contact" className="block text-center gradient-bg text-white font-semibold py-3 rounded-full">
                    Get Free Consultation
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
