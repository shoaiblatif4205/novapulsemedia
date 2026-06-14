import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaPhone, FaEnvelope } from 'react-icons/fa'

export default function FinalCTA() {
  return (
    <section className="py-24 bg-brand-navyMid relative overflow-hidden">
      {/* Decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-brand-green/8 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-brand-dark/8 blur-3xl" />
        <div className="absolute inset-0 opacity-5" style={{backgroundImage:'radial-gradient(circle, rgba(66,196,139,0.4) 1px, transparent 1px)', backgroundSize:'30px 30px'}} />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-green/30 bg-brand-green/10 text-brand-green text-xs font-heading font-semibold tracking-widest uppercase mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" /> Ready to Grow?
          </span>
          <h2 className="font-heading font-bold text-3xl lg:text-5xl text-white mb-5 leading-tight">
            Let's Build Your<br />
            <span className="gradient-text">Digital Success Story</span>
          </h2>
          <p className="text-gray-400 text-lg font-body mb-10 max-w-2xl mx-auto leading-relaxed">
            Join 150+ businesses that have scaled their growth with NovaPulseMedia. Get a free consultation and custom strategy for your business today.
          </p>

          <div className="flex flex-wrap gap-4 justify-center mb-10">
            <Link to="/contact"
              className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-10 py-4 rounded-full hover:shadow-brand hover:scale-105 transition-all duration-300 text-base">
              Start Your Growth Journey <FaArrowRight />
            </Link>
            <a href="tel:+923319102000"
              className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-8 py-4 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all duration-300 text-base">
              <FaPhone /> Call Us Now
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500 font-body">
            <span className="flex items-center gap-2"><span className="text-brand-green">✓</span> Free Consultation</span>
            <span className="flex items-center gap-2"><span className="text-brand-green">✓</span> No Long-Term Lock-ins</span>
            <span className="flex items-center gap-2"><span className="text-brand-green">✓</span> Results Guaranteed</span>
            <span className="flex items-center gap-2"><span className="text-brand-green">✓</span> Global Clients</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
