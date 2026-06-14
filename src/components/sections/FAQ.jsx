import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaPlus, FaMinus } from 'react-icons/fa'
import { Helmet } from 'react-helmet-async'
import SectionBadge from '../ui/SectionBadge'
import { faqs } from '../../data/faq'
import { buildFAQSchema } from '../../utils/seo'

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section className="section-padding bg-brand-navy">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(buildFAQSchema(faqs))}</script>
      </Helmet>
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionBadge>FAQs</SectionBadge>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-gray-400 mt-3 font-body">Everything you need to know about working with NovaPulseMedia.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div key={faq.id}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }}>
              <div className={`glass-card overflow-hidden transition-all duration-300 ${open === faq.id ? 'border-brand-green/40' : 'hover:border-brand-green/20'}`}>
                <button onClick={() => setOpen(open === faq.id ? null : faq.id)}
                  className="w-full flex items-center justify-between p-6 text-left gap-4">
                  <span className="font-heading font-semibold text-white text-base">{faq.question}</span>
                  <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all ${open === faq.id ? 'gradient-bg text-white' : 'border border-brand-green/30 text-brand-green'}`}>
                    {open === faq.id ? <FaMinus size={10} /> : <FaPlus size={10} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}>
                      <p className="px-6 pb-6 text-gray-400 text-sm font-body leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
