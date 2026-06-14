import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaQuoteLeft, FaStar, FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import SectionBadge from '../ui/SectionBadge'
import { testimonials } from '../../data/testimonials'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const prev = () => setActive(a => (a === 0 ? testimonials.length - 1 : a - 1))
  const next = () => setActive(a => (a === testimonials.length - 1 ? 0 : a + 1))

  return (
    <section className="section-padding bg-brand-navyMid overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionBadge>Client Reviews</SectionBadge>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto font-body">Real feedback from businesses we have helped grow through strategic digital marketing.</p>
        </div>

        {/* Main testimonial */}
        <div className="max-w-4xl mx-auto mb-10">
          <AnimatePresence mode="wait">
            <motion.div key={active}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="glass-card p-8 lg:p-12 text-center relative">
              <FaQuoteLeft className="text-brand-green/20 text-6xl absolute top-6 left-8" />
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(testimonials[active].rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-lg" />
                ))}
              </div>
              <p className="text-gray-300 text-lg lg:text-xl font-body leading-relaxed italic mb-8">
                "{testimonials[active].text}"
              </p>
              <div className="flex items-center justify-center gap-4">
                <img src={testimonials[active].image} alt={testimonials[active].name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-brand-green" />
                <div className="text-left">
                  <p className="font-heading font-bold text-white">{testimonials[active].name}</p>
                  <p className="text-brand-green text-sm">{testimonials[active].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <button onClick={prev} className="w-10 h-10 rounded-full border border-brand-green/30 flex items-center justify-center text-brand-green hover:bg-brand-green hover:text-white transition-all">
            <FaChevronLeft />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActive(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === active ? 'bg-brand-green w-6' : 'bg-gray-600 hover:bg-gray-400'}`} />
            ))}
          </div>
          <button onClick={next} className="w-10 h-10 rounded-full border border-brand-green/30 flex items-center justify-center text-brand-green hover:bg-brand-green hover:text-white transition-all">
            <FaChevronRight />
          </button>
        </div>

        {/* Thumbnail grid */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 max-w-2xl mx-auto">
          {testimonials.map((t, i) => (
            <button key={t.id} onClick={() => setActive(i)}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all ${i === active ? 'bg-brand-green/15 border border-brand-green/40' : 'hover:bg-white/5'}`}>
              <img src={t.image} alt={t.name} className={`w-10 h-10 rounded-full object-cover transition-all ${i === active ? 'border-2 border-brand-green' : 'opacity-60'}`} />
              <span className="text-xs text-gray-400 text-center leading-tight line-clamp-1">{t.name.split(' ')[0]}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
