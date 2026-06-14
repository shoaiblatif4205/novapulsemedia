import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaLinkedin, FaInstagram, FaArrowRight } from 'react-icons/fa'
import SectionBadge from '../ui/SectionBadge'
import { featuredTeam } from '../../data/team'

export default function TeamPreview() {
  return (
    <section className="section-padding bg-brand-navy">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionBadge>Our Team</SectionBadge>
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white">
            Meet the <span className="gradient-text">Experts Behind</span> Your Growth
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto font-body">A passionate team of digital marketing specialists, developers, designers, and strategists dedicated to your success.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {featuredTeam.map((member, i) => (
            <motion.div key={member.id}
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group glass-card overflow-hidden text-center hover:border-brand-green/40 transition-all duration-300">
              <div className="relative h-56 overflow-hidden bg-brand-navyMid">
                <img src={member.image} alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 gap-3">
                  {member.social?.linkedin && (
                    <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full bg-brand-green flex items-center justify-center text-white">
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
  )
}
