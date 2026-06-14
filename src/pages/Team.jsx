import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { FaLinkedin, FaInstagram, FaArrowRight, FaEnvelope } from 'react-icons/fa'
import { teamMembers, departments } from '../data/team'
import { organizationSchema } from '../utils/seo'

const teamSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "NovaPulseMedia Team",
  "url": "https://novapulsemedia.com.pk/team",
  "description": "Meet the expert team behind NovaPulseMedia — SEO specialists, developers, designers, marketers, and content creators.",
  "mainEntity": {
    "@type": "Organization",
    "name": "NovaPulseMedia",
    "member": teamMembers.map(m => ({
      "@type": "Person",
      "name": m.name,
      "jobTitle": m.role,
    }))
  }
}

function SectionBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-widest uppercase text-brand-green border border-brand-green/30 bg-brand-green/10 mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
      {children}
    </span>
  )
}

function MemberCard({ member, index }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6 }}
      className="group glass-card overflow-hidden hover:border-brand-green/40 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden bg-brand-navyMid">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-transparent" />

        {/* Department badge */}
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-brand-green/20 border border-brand-green/30 text-brand-green backdrop-blur-sm">
          {member.department}
        </span>

        {/* Social overlay on hover */}
        <div className="absolute inset-0 flex items-end justify-center pb-5 gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {member.social?.linkedin && (
            <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center text-white hover:scale-110 transition-transform shadow-brand">
              <FaLinkedin size={14} />
            </a>
          )}
          {member.social?.instagram && (
            <a href={member.social.instagram} target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center text-white hover:scale-110 transition-transform shadow-brand">
              <FaInstagram size={14} />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-heading font-bold text-white text-base group-hover:text-brand-green transition-colors">
          {member.name}
        </h3>
        <p className="text-brand-green text-sm font-body mt-0.5 mb-2">{member.role}</p>
        <p className="text-gray-400 text-xs font-body leading-relaxed line-clamp-2">{member.bio}</p>
      </div>
    </motion.div>
  )
}

export default function Team() {
  const [activeDept, setActiveDept] = useState('All')

  const filtered = teamMembers.filter(m =>
    activeDept === 'All' || m.department === activeDept
  )

  const founder = teamMembers.find(m => m.slug === 'shoaib-latif')
  const restFiltered = activeDept === 'All'
    ? filtered.filter(m => m.slug !== 'shoaib-latif')
    : filtered

  return (
    <>
      <Helmet>
        <title>Our Team — Meet the Experts Behind NovaPulseMedia</title>
        <meta name="description" content="Meet the NovaPulseMedia team — 12+ certified SEO specialists, web developers, designers, marketers, and content creators driving results for clients worldwide." />
        <meta name="keywords" content="NovaPulseMedia team, digital marketing experts, SEO specialists, web developers, Shoaib Latif founder" />
        <link rel="canonical" href="https://novapulsemedia.com.pk/team" />
        <meta property="og:title" content="Our Team — NovaPulseMedia" />
        <meta property="og:description" content="Meet the passionate team of digital marketing specialists, developers, designers, and strategists behind NovaPulseMedia." />
        <meta property="og:url" content="https://novapulsemedia.com.pk/team" />
        <script type="application/ld+json">{JSON.stringify(teamSchema)}</script>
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
            <SectionBadge>The People</SectionBadge>
            <h1 className="font-heading font-bold text-4xl lg:text-6xl text-white mb-5 leading-tight">
              Meet the <span className="gradient-text">Experts</span><br />Behind Your Growth
            </h1>
            <p className="text-gray-400 text-lg font-body max-w-2xl mx-auto leading-relaxed">
              A passionate team of 12+ certified digital marketing specialists, developers, designers, SEO experts, and content creators — all dedicated to scaling your business.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── Founder spotlight ── */}
      {founder && activeDept === 'All' && (
        <section className="py-16 bg-brand-navyMid border-y border-brand-green/10">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-10">
              <SectionBadge>Leadership</SectionBadge>
              <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white">
                Founder & <span className="gradient-text">Visionary</span>
              </h2>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="max-w-4xl mx-auto glass-card overflow-hidden hover:border-brand-green/40 transition-all duration-300 lg:flex"
            >
              {/* Photo */}
              <div className="relative lg:w-72 h-72 lg:h-auto shrink-0 overflow-hidden bg-brand-navyMid">
                <img src={founder.image} alt={founder.name}
                  className="w-full h-full object-cover object-top" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-brand-navy/30 lg:bg-gradient-to-t lg:from-brand-navy/30 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col justify-center">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-brand-green/15 border border-brand-green/30 text-brand-green w-fit mb-4">
                  ⭐ Founder & CEO
                </span>
                <h3 className="font-heading font-bold text-white text-2xl lg:text-3xl mb-2">{founder.name}</h3>
                <p className="text-brand-green text-sm font-body mb-4">{founder.role} — NovaPulseMedia</p>
                <p className="text-gray-400 font-body text-sm leading-relaxed mb-6">{founder.bio}</p>
                <div className="flex flex-wrap gap-3">
                  {founder.social?.linkedin && (
                    <a href={founder.social.linkedin} target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-5 py-2.5 rounded-full hover:shadow-brand hover:scale-105 transition-all text-sm">
                      <FaLinkedin /> LinkedIn
                    </a>
                  )}
                  <a href="mailto:info@novapulsemedia.com.pk"
                    className="inline-flex items-center gap-2 border border-brand-green/40 text-brand-green font-heading font-semibold px-5 py-2.5 rounded-full hover:bg-brand-green/10 transition-all text-sm">
                    <FaEnvelope /> Contact
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* ── Filter tabs + Team grid ── */}
      <section className="section-padding bg-brand-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <SectionBadge>Full Team</SectionBadge>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white mb-6">
              Our <span className="gradient-text">Department Experts</span>
            </h2>

            {/* Department filter */}
            <div className="flex flex-wrap gap-2 justify-center">
              {departments.map(dept => (
                <button key={dept} onClick={() => setActiveDept(dept)}
                  className={`px-4 py-2 rounded-full text-xs font-heading font-semibold border transition-all ${activeDept === dept
                    ? 'gradient-bg text-white border-transparent shadow-brand'
                    : 'border-white/10 text-gray-400 hover:border-brand-green/40 hover:text-white bg-white/3'}`}>
                  {dept}
                  <span className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full ${activeDept === dept ? 'bg-white/20' : 'bg-white/10'}`}>
                    {dept === 'All' ? teamMembers.length : teamMembers.filter(m => m.department === dept).length}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeDept}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {(activeDept === 'All' ? restFiltered : filtered).map((member, i) => (
                <MemberCard key={member.id} member={member} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── Stats strip ── */}
      <section className="py-12 bg-brand-navyMid border-y border-brand-green/10">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: '12+', label: 'Team Members' },
            { value: '6',   label: 'Departments' },
            { value: '25+', label: 'Certifications' },
            { value: '5+',  label: 'Years Combined Exp.' },
          ].map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}>
              <div className="font-heading font-bold text-3xl gradient-text">{s.value}</div>
              <div className="text-gray-400 text-sm font-body mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Join us CTA ── */}
      <section className="py-24 bg-brand-navy relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-brand-green/8 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-brand-dark/8 blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <SectionBadge>We Are Hiring</SectionBadge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white mb-4">
              Want to Join the<br />
              <span className="gradient-text">NovaPulseMedia Team?</span>
            </h2>
            <p className="text-gray-400 font-body mb-8 leading-relaxed">
              We are always looking for talented SEO specialists, developers, designers, content writers, and marketers to join our growing team.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/career"
                className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-10 py-4 rounded-full hover:shadow-brand hover:scale-105 transition-all text-base">
                View Open Positions <FaArrowRight />
              </Link>
              <Link to="/contact"
                className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-8 py-4 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all text-base">
                Get in Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}