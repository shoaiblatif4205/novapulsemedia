import { useState } from 'react'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import emailjs from '@emailjs/browser'
import {
  FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook,
  FaInstagram, FaTiktok, FaYoutube, FaLinkedin,
  FaPaperPlane, FaCheckCircle, FaClock, FaArrowRight
} from 'react-icons/fa'
import { organizationSchema } from '../utils/seo'

/* ── Schema ─────────────────────────────────────── */
const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact NovaPulseMedia",
  "url": "https://novapulsemedia.com.pk/contact",
  "description": "Get in touch with NovaPulseMedia for a free digital marketing consultation.",
  "mainEntity": {
    "@type": "Organization",
    "name": "NovaPulseMedia",
    "email": "info@novapulsemedia.com.pk",
    "telephone": ["+923319102000", "+923226807500"],
    "url": "https://novapulsemedia.com.pk",
  }
}

/* ── Data ────────────────────────────────────────── */
const contactInfo = [
  {
    icon: FaEnvelope,
    label: 'Email Us',
    value: 'info@novapulsemedia.com.pk',
    href: 'mailto:info@novapulsemedia.com.pk',
    desc: 'We reply within 24 hours',
    color: '#42C48B',
  },
  {
    icon: FaPhone,
    label: 'Call Us',
    value: '+92 331 9102000',
    value2: '+92 322 6807500',
    href: 'tel:+923319102000',
    desc: 'Mon – Sat, 9am – 7pm PKT',
    color: '#3B82F6',
  },
  {
    icon: FaMapMarkerAlt,
    label: 'Location',
    value: 'Lahore, Pakistan',
    desc: 'Remote-first — serving clients worldwide',
    color: '#EC4899',
  },
  {
    icon: FaClock,
    label: 'Working Hours',
    value: 'Mon – Sat: 9am – 7pm',
    desc: 'PKT (UTC+5) · Sunday closed',
    color: '#F59E0B',
  },
]

const socials = [
  { Icon: FaFacebook,  label: 'Facebook',  url: 'https://web.facebook.com/novapulsemediainfo', color: '#1877F2' },
  { Icon: FaInstagram, label: 'Instagram', url: 'https://www.instagram.com/novapulse_media/',  color: '#E1306C' },
  { Icon: FaTiktok,    label: 'TikTok',    url: 'https://www.tiktok.com/@novapulse.media',     color: '#ffffff' },
  { Icon: FaYoutube,   label: 'YouTube',   url: 'https://www.youtube.com/@NovaPulseMedia',     color: '#FF0000' },
  { Icon: FaLinkedin,  label: 'LinkedIn',  url: 'https://www.linkedin.com/company/novapulsemedia/', color: '#0A66C2' },
]

const services = [
  'AI Digital Marketing', 'SEO / AEO / GEO', 'Website Development',
  'Design & Branding', 'Content Writing', 'Video Editing',
  'Google Ads / PPC', 'Social Media Management', 'Other',
]

const budgets = [
  'Under $500', '$500 – $1,000', '$1,000 – $3,000',
  '$3,000 – $5,000', '$5,000+', 'Not sure yet',
]

function SectionBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-widest uppercase text-brand-green border border-brand-green/30 bg-brand-green/10 mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
      {children}
    </span>
  )
}

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm()

  const onSubmit = async (data) => {
    try {
      await emailjs.send(
        'service_ft2fead',
        'template_po881dn',
        {
          from_name:  data.name,
          from_email: data.email,
          phone:      data.phone || 'Not provided',
          company:    data.company || 'Not provided',
          service:    data.service,
          budget:     data.budget || 'Not specified',
          message:    data.message,
          name:       data.name,
          email:      data.email,
          time:       new Date().toLocaleString(),
        },
        'PXcpx0iosgWF_Ne5S'
      )
      setSubmitted(true)
      reset()
    } catch (error) {
      console.error('EmailJS error:', error)
      alert('Something went wrong. Please email us directly at info@novapulsemedia.com.pk')
    }
  }

  return (
    <>
      <Helmet>
        <title>Contact NovaPulseMedia — Get a Free Digital Marketing Consultation</title>
        <meta name="description" content="Contact NovaPulseMedia for a free digital marketing consultation. Call +92 331 9102000 or email info@novapulsemedia.com.pk. We reply within 24 hours." />
        <meta name="keywords" content="contact NovaPulseMedia, digital marketing consultation, free marketing audit, hire digital marketing agency" />
        <link rel="canonical" href="https://novapulsemedia.com.pk/contact" />
        <meta property="og:title" content="Contact NovaPulseMedia — Free Consultation" />
        <meta property="og:description" content="Get in touch for a free digital marketing consultation. Email or call us today." />
        <meta property="og:url" content="https://novapulsemedia.com.pk/contact" />
        <script type="application/ld+json">{JSON.stringify(contactPageSchema)}</script>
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
            <SectionBadge>Get In Touch</SectionBadge>
            <h1 className="font-heading font-bold text-4xl lg:text-6xl text-white mb-5 leading-tight">
              Let's Grow Your<br />
              <span className="gradient-text">Business Together</span>
            </h1>
            <p className="text-gray-400 text-lg font-body max-w-2xl mx-auto leading-relaxed">
              Ready to scale your digital presence? Fill in the form below or reach out directly — we will get back to you within 24 hours with a custom strategy for your business.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Contact info cards ── */}
      <section className="py-12 bg-brand-navyMid border-y border-brand-green/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {contactInfo.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div key={item.label}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-card p-5 hover:border-brand-green/30 transition-all">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${item.color}15`, border: `1px solid ${item.color}25` }}>
                  <Icon size={18} style={{ color: item.color }} />
                </div>
                <p className="font-heading font-semibold text-white text-sm mb-1">{item.label}</p>
                {item.href ? (
                  <a href={item.href} className="text-brand-green text-sm font-body hover:underline block">{item.value}</a>
                ) : (
                  <p className="text-brand-green text-sm font-body">{item.value}</p>
                )}
                {item.value2 && (
                  <a href="tel:+923226807500" className="text-brand-green text-sm font-body hover:underline block">{item.value2}</a>
                )}
                <p className="text-gray-500 text-xs font-body mt-1">{item.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ── Main: Form + Sidebar ── */}
      <section className="section-padding bg-brand-navy">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-12">

          {/* ── Contact Form ── */}
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="lg:col-span-2">
            <SectionBadge>Free Consultation</SectionBadge>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white mb-2">
              Send Us a <span className="gradient-text">Message</span>
            </h2>
            <p className="text-gray-400 font-body text-sm mb-8">Fill in the form and our team will reach out within 24 hours with a tailored plan.</p>

            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="glass-card p-10 text-center border-brand-green/30">
                <div className="text-6xl mb-5">🎉</div>
                <h3 className="font-heading font-bold text-white text-2xl mb-3">Message Sent!</h3>
                <p className="text-gray-400 font-body mb-6 leading-relaxed">
                  Thank you for reaching out! We have received your message and will get back to you within 24 hours with a custom strategy.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <button onClick={() => setSubmitted(false)}
                    className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-7 py-3 rounded-full hover:shadow-brand transition-all text-sm">
                    Send Another Message
                  </button>
                  <Link to="/services"
                    className="inline-flex items-center gap-2 border border-brand-green/40 text-brand-green font-heading font-semibold px-6 py-3 rounded-full hover:bg-brand-green/10 transition-all text-sm">
                    Explore Services <FaArrowRight />
                  </Link>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* Name + Email row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-heading font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">Full Name *</label>
                    <input {...register('name', { required: 'Name is required' })}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-body placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors" />
                    {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-heading font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">Email Address *</label>
                    <input {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })}
                      type="email" placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-body placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors" />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                </div>

                {/* Phone + Company row */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-heading font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">Phone Number</label>
                    <input {...register('phone')}
                      placeholder="+92 300 0000000"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-body placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-heading font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">Company / Website</label>
                    <input {...register('company')}
                      placeholder="yourcompany.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-body placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors" />
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label className="block text-xs font-heading font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">Service Interested In *</label>
                  <select {...register('service', { required: 'Please select a service' })}
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-body focus:outline-none focus:border-brand-green/50 transition-colors appearance-none cursor-pointer">
                    <option value="" className="bg-brand-navy">Select a service...</option>
                    {services.map(s => <option key={s} value={s} className="bg-brand-navy">{s}</option>)}
                  </select>
                  {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service.message}</p>}
                </div>

                {/* Budget */}
                <div>
                  <label className="block text-xs font-heading font-semibold text-gray-300 mb-2 uppercase tracking-wide">Monthly Budget</label>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map(b => (
                      <label key={b} className="cursor-pointer">
                        <input type="radio" value={b} {...register('budget')} className="sr-only peer" />
                        <span className="inline-block px-4 py-2 rounded-full text-xs font-body border border-white/10 text-gray-400 peer-checked:border-brand-green peer-checked:text-brand-green peer-checked:bg-brand-green/10 hover:border-white/20 transition-all">
                          {b}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-heading font-semibold text-gray-300 mb-1.5 uppercase tracking-wide">Your Message *</label>
                  <textarea {...register('message', { required: 'Message is required', minLength: { value: 20, message: 'Please write at least 20 characters' } })}
                    rows={5} placeholder="Tell us about your business, goals, and what you need help with..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-body placeholder-gray-500 focus:outline-none focus:border-brand-green/50 transition-colors resize-none" />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
                </div>

                <button type="submit" disabled={isSubmitting}
                  className="w-full gradient-bg text-white font-heading font-semibold py-4 rounded-xl hover:shadow-brand hover:scale-[1.01] transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:scale-100 text-base">
                  {isSubmitting ? (
                    <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Sending...</>
                  ) : (
                    <><FaPaperPlane /> Send Message — It's Free</>
                  )}
                </button>

                <p className="text-gray-600 text-xs font-body text-center">
                  By submitting, you agree to our{' '}
                  <Link to="/privacy-policy" className="text-brand-green hover:underline">Privacy Policy</Link>.
                  No spam, ever.
                </p>
              </form>
            )}
          </motion.div>

          {/* ── Sidebar ── */}
          <motion.aside initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6">

            {/* Quick contact */}
            <div className="glass-card p-6 border-brand-green/20">
              <h3 className="font-heading font-bold text-white text-base mb-4">Prefer to Talk?</h3>
              <div className="space-y-3">
                <a href="tel:+923319102000"
                  className="flex items-center gap-3 p-3 rounded-xl bg-brand-green/10 border border-brand-green/20 hover:border-brand-green/40 transition-all group">
                  <div className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center shrink-0">
                    <FaPhone size={13} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-heading font-semibold group-hover:text-brand-green transition-colors">+92 331 9102000</p>
                    <p className="text-gray-500 text-xs font-body">Tap to call</p>
                  </div>
                </a>
                <a href="tel:+923226807500"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-brand-green/20 transition-all group">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <FaPhone size={13} className="text-brand-green" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-heading font-semibold group-hover:text-brand-green transition-colors">+92 322 6807500</p>
                    <p className="text-gray-500 text-xs font-body">Tap to call</p>
                  </div>
                </a>
                <a href="mailto:info@novapulsemedia.com.pk"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-brand-green/20 transition-all group">
                  <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <FaEnvelope size={13} className="text-brand-green" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-heading font-semibold group-hover:text-brand-green transition-colors break-all">info@novapulsemedia.com.pk</p>
                    <p className="text-gray-500 text-xs font-body">Reply in 24hrs</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Social */}
            <div className="glass-card p-6">
              <h3 className="font-heading font-bold text-white text-base mb-4">Follow Us</h3>
              <div className="space-y-2.5">
                {socials.map(({ Icon, label, url, color }) => (
                  <a key={label} href={url} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-all group">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/5 group-hover:scale-110 transition-transform">
                      <Icon size={15} style={{ color }} />
                    </div>
                    <span className="text-gray-400 text-sm font-body group-hover:text-white transition-colors">{label}</span>
                    <FaArrowRight className="ml-auto text-xs text-gray-600 group-hover:text-brand-green transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            {/* Trust */}
            <div className="glass-card p-6">
              <h3 className="font-heading font-bold text-white text-base mb-4">Why Contact Us?</h3>
              <ul className="space-y-2.5">
                {[
                  'Free consultation — no obligation',
                  'Response within 24 hours',
                  'Custom strategy for your business',
                  'No long-term contracts required',
                  'Serving clients worldwide',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-400 font-body">
                    <FaCheckCircle className="text-brand-green text-xs mt-0.5 shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.aside>
        </div>
      </section>
    </>
  )
}