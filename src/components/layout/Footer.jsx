import { Link } from 'react-router-dom'
import { FaFacebook, FaInstagram, FaTiktok, FaYoutube, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa'
import { serviceCategories } from '../../data/services'

const socials = [
  { Icon: FaFacebook, url: 'https://web.facebook.com/novapulsemediainfo', label: 'Facebook' },
  { Icon: FaInstagram, url: 'https://www.instagram.com/novapulse_media/', label: 'Instagram' },
  { Icon: FaTiktok, url: 'https://www.tiktok.com/@novapulse.media', label: 'TikTok' },
  { Icon: FaYoutube, url: 'https://www.youtube.com/@NovaPulseMedia', label: 'YouTube' },
  { Icon: FaLinkedin, url: 'https://www.linkedin.com/company/novapulsemedia/', label: 'LinkedIn' },
]

export default function Footer() {
  return (
    <footer className="bg-brand-navyMid border-t border-brand-green/10">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand Column */}
        <div className="lg:col-span-1">
          <Link to="/" className="flex items-center gap-3 mb-5">
            <img src="/assets/logo.png" alt="NovaPulseMedia" className="w-10 h-10" />
            <span className="font-heading font-bold text-xl text-white">NovaPulse<span className="gradient-text">Media</span></span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed mb-6">
            AI-powered digital marketing agency helping businesses worldwide grow through innovative strategies, cutting-edge technology, and measurable results.
          </p>
          <div className="flex items-center gap-3">
            {socials.map(({ Icon, url, label }) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="w-9 h-9 rounded-full border border-brand-green/30 flex items-center justify-center text-gray-400 hover:text-brand-green hover:border-brand-green hover:bg-brand-green/10 transition-all">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-heading font-semibold text-white mb-5 text-sm uppercase tracking-wider">Our Services</h4>
          <ul className="space-y-2.5">
            {serviceCategories.map(s => (
              <li key={s.id}>
                <Link to={`/services/${s.slug}`} className="flex items-center gap-2 text-gray-400 text-sm hover:text-brand-green transition-colors group">
                  <FaArrowRight className="text-xs text-brand-green/50 group-hover:text-brand-green transition-colors" />
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-semibold text-white mb-5 text-sm uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2.5">
            {[
              { label: 'Home', to: '/' }, { label: 'About Us', to: '/about' },
              { label: 'Portfolio', to: '/portfolio' }, { label: 'Blog', to: '/blog' },
              { label: 'Team', to: '/team' }, { label: 'Career', to: '/career' },
              { label: 'Contact Us', to: '/contact' }, { label: 'Privacy Policy', to: '/privacy-policy' },
              { label: 'Terms & Conditions', to: '/terms' }, { label: 'HTML Sitemap', to: '/sitemap' },
            ].map(l => (
              <li key={l.label}>
                <Link to={l.to} className="flex items-center gap-2 text-gray-400 text-sm hover:text-brand-green transition-colors group">
                  <FaArrowRight className="text-xs text-brand-green/50 group-hover:text-brand-green transition-colors" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading font-semibold text-white mb-5 text-sm uppercase tracking-wider">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-gray-400 text-sm">
              <FaEnvelope className="text-brand-green mt-1 shrink-0" />
              <a href="mailto:info@novapulsemedia.com.pk" className="hover:text-brand-green transition-colors">info@novapulsemedia.com.pk</a>
            </li>
            <li className="flex items-start gap-3 text-gray-400 text-sm">
              <FaPhone className="text-brand-green mt-1 shrink-0" />
              <div>
                <a href="tel:+923319102000" className="block hover:text-brand-green transition-colors">+92 331 9102000</a>
                <a href="tel:+923226807500" className="block hover:text-brand-green transition-colors">+92 322 6807500</a>
              </div>
            </li>
            <li className="flex items-start gap-3 text-gray-400 text-sm">
              <FaMapMarkerAlt className="text-brand-green mt-1 shrink-0" />
              <span>Lahore, Pakistan</span>
            </li>
          </ul>

          <div className="mt-6 p-4 rounded-xl bg-brand-green/10 border border-brand-green/20">
            <p className="text-xs text-gray-400 mb-2">Ready to grow your business?</p>
            <Link to="/contact" className="text-brand-green font-semibold text-sm hover:underline">
              Get Free Consultation →
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} <span className="text-brand-green font-semibold">NovaPulseMedia</span>. All Rights Reserved.</p>
          <p>Designed & Built by <span className="text-brand-green font-semibold">NovaPulseMedia Team</span></p>
        </div>
      </div>
    </footer>
  )
}
