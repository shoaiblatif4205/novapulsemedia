import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import {
  FaArrowRight, FaCheckCircle, FaLinkedin, FaInstagram,
  FaLightbulb, FaHandshake, FaStar, FaPalette, FaChartLine, FaUsers
} from 'react-icons/fa'
import { organizationSchema } from '../utils/seo'
import { featuredTeam } from '../data/team'

/* ─── Schema ─────────────────────────────────────────── */
const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "About NovaPulseMedia",
  "url": "https://novapulsemedia.com.pk/about",
  "description": "Learn about NovaPulseMedia — an AI-powered digital marketing agency founded by Shoaib Latif.",
  "mainEntity": {
    "@type": "Organization",
    "name": "NovaPulseMedia",
    "founder": { "@type": "Person", "name": "Shoaib Latif" },
    "foundingDate": "2025",
    "url": "https://novapulsemedia.com.pk"
  }
}

const founderSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Shoaib Latif",
  "jobTitle": "Founder & CEO",
  "worksFor": { "@type": "Organization", "name": "NovaPulseMedia" },
  "url": "https://novapulsemedia.com.pk",
  "email": "info@novapulsemedia.com.pk",
  "sameAs": [
    "https://www.linkedin.com/company/novapulsemedia/",
    "https://web.facebook.com/novapulsemediainfo",
    "https://www.instagram.com/novapulse_media/"
  ]
}

/* ─── Data ────────────────────────────────────────────── */
const stats = [
  { value: '200+', label: 'Projects Delivered' },
  { value: '150+', label: 'Happy Clients' },
  { value: '25+',  label: 'Expert Team' },
  { value: '5+',   label: 'Years Experience' },
]

const values = [
  { icon: FaLightbulb, title: 'Innovation',   color: '#42C48B', desc: 'We continuously explore new AI tools and digital strategies to deliver cutting-edge solutions.' },
  { icon: FaHandshake, title: 'Integrity',    color: '#3B82F6', desc: 'We believe in transparency, honesty, and building long-term relationships with our clients.' },
  { icon: FaStar,      title: 'Excellence',   color: '#F59E0B', desc: 'We strive for the highest standards in every project, campaign, and client interaction.' },
  { icon: FaPalette,   title: 'Creativity',   color: '#EC4899', desc: 'We combine strategic thinking with creative execution to produce impactful digital experiences.' },
  { icon: FaChartLine, title: 'Growth',       color: '#8B5CF6', desc: 'Our success is measured by the growth and success of our clients — always.' },
  { icon: FaUsers,     title: 'Collaboration',color: '#EF4444', desc: 'We work closely with clients as partners to achieve shared goals and long-term success.' },
]

const milestones = [
  { year: '2025', title: 'Agency Founded',          desc: 'NovaPulseMedia launched with a vision to bridge AI and marketing for businesses worldwide.' },
  { year: '2025', title: 'First 50 Clients',        desc: 'Rapidly scaled to 50+ satisfied clients across Pakistan and international markets.' },
  { year: '2025', title: '100+ Projects Delivered', desc: 'Hit the milestone of 100 successful campaigns, websites, and marketing strategies.' },
  { year: '2025', title: 'Team of 25+ Experts',     desc: 'Expanded the team with certified SEO, dev, design, and marketing specialists.' },
  { year: '2025', title: '200+ Projects & Growing', desc: 'Today, 200+ projects delivered with a global client base spanning 10+ industries.' },
]

/* ─── Sub-components ──────────────────────────────────── */
function SectionBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-widest uppercase text-brand-green border border-brand-green/30 bg-brand-green/10 mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
      {children}
    </span>
  )
}

/* ─── Page ────────────────────────────────────────────── */
export default function About() {
  return (
    <>
      <Helmet>
        <title>About NovaPulseMedia — AI Digital Marketing Agency | Founder Shoaib Latif</title>
        <meta name="description" content="Learn about NovaPulseMedia — an AI-powered digital marketing agency founded by Shoaib Latif. Our mission, vision, core values, team, and milestones." />
        <meta name="keywords" content="about NovaPulseMedia, Shoaib Latif, digital marketing agency about, AI marketing agency Pakistan, agency mission vision" />
        <link rel="canonical" href="https://novapulsemedia.com.pk/about" />
        <meta property="og:title" content="About NovaPulseMedia — AI Digital Marketing Agency" />
        <meta property="og:description" content="Discover the story behind NovaPulseMedia, our founder Shoaib Latif, mission, values, and the expert team driving results worldwide." />
        <meta property="og:url" content="https://novapulsemedia.com.pk/about" />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(aboutPageSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(founderSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
      </Helmet>

      {/* ── 1. Hero Banner ── */}
      <section className="relative pt-28 pb-20 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-brand-green/8 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-brand-dark/8 blur-3xl" />
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: 'linear-gradient(rgba(66,196,139,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(66,196,139,0.3) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <SectionBadge>About Us</SectionBadge>
            <h1 className="font-heading font-bold text-4xl lg:text-6xl text-white mb-5 leading-tight">
              The Agency Behind Your<br /><span className="gradient-text">Digital Growth</span>
            </h1>
            <p className="text-gray-400 text-lg font-body leading-relaxed max-w-2xl mx-auto mb-8">
              NovaPulseMedia is an AI-powered digital marketing agency on a mission to empower businesses worldwide through innovative strategies, cutting-edge technology, and measurable results.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-8 py-3.5 rounded-full hover:shadow-brand hover:scale-105 transition-all">
                Work With Us <FaArrowRight />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-8 py-3.5 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all">
                Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 2. Stats Bar ── */}
      <section className="py-10 bg-brand-navyMid border-y border-brand-green/10">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
              className="text-center">
              <div className="font-heading font-bold text-3xl gradient-text">{s.value}</div>
              <div className="text-gray-400 text-sm font-body mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── 3. Story + Founder ── */}
      <section className="section-padding bg-brand-navy">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
          {/* Founder image */}
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
            className="relative">
            <div className="relative rounded-3xl overflow-hidden">
              <img src="/assets/shoaib-latif.jpg" alt="Shoaib Latif — Founder & CEO NovaPulseMedia"
                className="w-full h-[520px] object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-5 glass-card p-5 rounded-2xl shadow-brand">
              <p className="font-heading font-bold text-white text-sm">Shoaib Latif</p>
              <p className="text-brand-green text-xs mt-0.5">Founder & CEO</p>
              <div className="flex gap-3 mt-3">
                <a href="https://www.linkedin.com/company/novapulsemedia/" target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white hover:scale-110 transition-transform">
                  <FaLinkedin size={13} />
                </a>
                <a href="https://www.instagram.com/novapulse_media/" target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white hover:scale-110 transition-transform">
                  <FaInstagram size={13} />
                </a>
              </div>
            </div>
            {/* Experience badge */}
            <div className="absolute top-6 -left-5 glass-card px-4 py-3 rounded-xl hidden lg:block">
              <p className="text-brand-green font-heading font-bold text-lg">5+ Years</p>
              <p className="text-gray-400 text-xs">Digital Experience</p>
            </div>
          </motion.div>

          {/* Story text */}
          <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}>
            <SectionBadge>Our Story</SectionBadge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white mb-5">
              Built With a Vision to <span className="gradient-text">Empower Businesses</span> Worldwide
            </h2>
            <div className="space-y-4 text-gray-400 font-body text-sm leading-relaxed">
              <p>
                Shoaib Latif is the Founder &amp; CEO of NovaPulseMedia — an AI-powered digital marketing agency focused on helping businesses grow through innovative marketing strategies, search engine optimisation, content marketing, paid advertising, web development, branding, and emerging AI technologies.
              </p>
              <p>
                With a deep passion for digital innovation and business growth, Shoaib founded NovaPulseMedia with a vision to bridge the gap between technology and marketing. His goal is to empower startups, small businesses, e-commerce brands, law firms, and enterprises with data-driven marketing solutions that generate measurable results.
              </p>
              <p>
                Under his leadership, NovaPulseMedia delivers modern digital experiences by combining creativity, strategy, automation, and AI-powered insights. Today, the agency helps brands strengthen their online presence, increase visibility, generate qualified leads, and achieve sustainable growth in an increasingly competitive digital landscape.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-8">
              {['AI-Powered Campaigns', 'Transparent Reporting', 'Global Client Base', 'Proven ROI Strategies'].map(item => (
                <div key={item} className="flex items-center gap-2 text-sm text-gray-300 font-body">
                  <FaCheckCircle className="text-brand-green shrink-0" /> {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 4. Mission & Vision ── */}
      <section className="section-padding bg-brand-navyMid">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <SectionBadge>Purpose</SectionBadge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
              Our <span className="gradient-text">Mission & Vision</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Mission */}
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5 }}
              className="glass-card p-8 relative overflow-hidden group hover:border-brand-green/40 transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-brand-green/5 -translate-y-1/2 translate-x-1/2" />
              <span className="text-4xl mb-5 block">🎯</span>
              <h3 className="font-heading font-bold text-white text-xl mb-3">Our Mission</h3>
              <p className="text-gray-400 font-body text-sm leading-relaxed">
                To empower businesses with innovative AI-driven marketing solutions that enhance visibility, strengthen brand presence, and generate measurable business growth through strategic digital transformation.
              </p>
            </motion.div>
            {/* Vision */}
            <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-card p-8 relative overflow-hidden group hover:border-brand-green/40 transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-brand-green/5 -translate-y-1/2 translate-x-1/2" />
              <span className="text-4xl mb-5 block">🌍</span>
              <h3 className="font-heading font-bold text-white text-xl mb-3">Our Vision</h3>
              <p className="text-gray-400 font-body text-sm leading-relaxed">
                To become a globally recognised digital marketing agency that helps businesses unlock their full potential through technology, creativity, data-driven strategies, and artificial intelligence.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 5. Core Values ── */}
      <section className="section-padding bg-brand-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <SectionBadge>What We Stand For</SectionBadge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
              Our <span className="gradient-text">Core Values</span>
            </h2>
            <p className="text-gray-400 mt-3 max-w-xl mx-auto font-body">The principles that guide every decision, every campaign, and every client relationship at NovaPulseMedia.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <motion.div key={v.title}
                  initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                  whileHover={{ y: -5 }}
                  className="glass-card p-7 group hover:border-brand-green/30 transition-all duration-300">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
                    style={{ background: `${v.color}15`, border: `1px solid ${v.color}25` }}>
                    <Icon size={20} style={{ color: v.color }} />
                  </div>
                  <h3 className="font-heading font-bold text-white text-lg mb-2 group-hover:text-brand-green transition-colors">{v.title}</h3>
                  <p className="text-gray-400 text-sm font-body leading-relaxed">{v.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 6. Timeline / Milestones ── */}
      <section className="section-padding bg-brand-navyMid overflow-hidden">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <SectionBadge>Our Journey</SectionBadge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
              <span className="gradient-text">Milestones</span> That Define Us
            </h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-brand-green/50 via-brand-green/20 to-transparent -translate-x-1/2" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`relative flex items-start gap-6 lg:gap-0 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  {/* Dot */}
                  <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full gradient-bg border-2 border-brand-navy shadow-brand z-10 mt-1.5" />
                  {/* Spacer */}
                  <div className="hidden lg:block w-1/2" />
                  {/* Card */}
                  <div className={`ml-14 lg:ml-0 w-full lg:w-1/2 ${i % 2 === 0 ? 'lg:pl-10' : 'lg:pr-10'}`}>
                    <div className="glass-card p-5 hover:border-brand-green/30 transition-all">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-heading font-bold gradient-bg text-white mb-3">{m.year}</span>
                      <h3 className="font-heading font-bold text-white text-base mb-1">{m.title}</h3>
                      <p className="text-gray-400 text-sm font-body leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. Featured Team ── */}
      <section className="section-padding bg-brand-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <SectionBadge>The Experts</SectionBadge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
              Meet Our <span className="gradient-text">Leadership Team</span>
            </h2>
            <p className="text-gray-400 mt-3 max-w-xl mx-auto font-body">The talented people powering your growth behind the scenes.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {featuredTeam.map((member, i) => (
              <motion.div key={member.id}
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group glass-card overflow-hidden hover:border-brand-green/40 transition-all duration-300 text-center">
                <div className="relative h-56 overflow-hidden bg-brand-navyMid">
                  <img src={member.image} alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 gap-3">
                    {member.social?.linkedin && (
                      <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer"
                        className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center text-white">
                        <FaLinkedin size={14} />
                      </a>
                    )}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-heading font-bold text-white text-base group-hover:text-brand-green transition-colors">{member.name}</h3>
                  <p className="text-brand-green text-sm mt-1">{member.role}</p>
                  <p className="text-gray-500 text-xs mt-1">{member.department}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/team" className="inline-flex items-center gap-2 border-2 border-brand-green text-brand-green font-heading font-semibold px-8 py-3.5 rounded-full hover:bg-brand-green hover:text-white transition-all duration-300">
              Meet Full Team <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ── 8. CTA ── */}
      <section className="py-24 bg-brand-navyMid relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-brand-green/8 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-brand-dark/8 blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <SectionBadge>Let's Work Together</SectionBadge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white mb-4">
              Ready to <span className="gradient-text">Grow Your Business?</span>
            </h2>
            <p className="text-gray-400 font-body mb-8 leading-relaxed">
              Partner with NovaPulseMedia and get a tailored digital strategy that drives real, measurable growth for your brand — worldwide.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-10 py-4 rounded-full hover:shadow-brand hover:scale-105 transition-all text-base">
                Get Free Consultation <FaArrowRight />
              </Link>
              <Link to="/portfolio" className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-8 py-4 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all text-base">
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}