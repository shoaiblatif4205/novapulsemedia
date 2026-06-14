import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaPlay, FaCheckCircle } from 'react-icons/fa'

const trustBadges = ['AI-Powered Strategy', 'Data-Driven Results', 'Global Clients', '5-Star Rated']

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-navy">
      {/* Animated background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-green/10 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-brand-dark/10 blur-3xl animate-pulse-slow" style={{animationDelay:'2s'}} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-brand-green/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-brand-green/3" />
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-5" style={{backgroundImage:'linear-gradient(rgba(66,196,139,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(66,196,139,0.3) 1px, transparent 1px)', backgroundSize:'60px 60px'}} />
      </div>

      {/* Floating shapes */}
      <motion.div animate={{y:[0,-20,0], rotate:[0,5,0]}} transition={{duration:6,repeat:Infinity,ease:'easeInOut'}}
        className="absolute top-20 right-16 w-16 h-16 rounded-2xl border border-brand-green/20 bg-brand-green/5 hidden lg:block" />
      <motion.div animate={{y:[0,15,0], rotate:[0,-5,0]}} transition={{duration:7,repeat:Infinity,ease:'easeInOut',delay:1}}
        className="absolute bottom-32 left-12 w-10 h-10 rounded-full border border-brand-green/30 bg-brand-green/5 hidden lg:block" />
      <motion.div animate={{y:[0,-12,0]}} transition={{duration:5,repeat:Infinity,ease:'easeInOut',delay:2}}
        className="absolute top-1/2 right-8 w-6 h-6 rounded-full bg-brand-green/20 hidden lg:block" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <div>
          {/* Badge */}
          <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5}}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-green/30 bg-brand-green/10 mb-6">
            <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
            <span className="text-brand-green text-xs font-heading font-semibold tracking-widest uppercase">AI-Powered Digital Marketing Agency</span>
          </motion.div>

          {/* Headline */}
          <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.1}}
            className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-tight text-white mb-6">
            Pulse of the{' '}
            <span className="relative">
              <span className="gradient-text">Digital</span>
            </span>
            {' '}Future
          </motion.h1>

          {/* Sub headline */}
          <motion.p initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.2}}
            className="text-gray-400 text-lg lg:text-xl leading-relaxed mb-8 max-w-xl font-body">
            We combine <span className="text-brand-green font-semibold">AI technology</span> with proven marketing strategies to grow your brand, dominate search engines, and scale revenue — worldwide.
          </motion.p>

          {/* CTAs */}
          <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.6,delay:0.3}}
            className="flex flex-wrap gap-4 mb-10">
            <Link to="/contact"
              className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-8 py-4 rounded-full hover:shadow-brand hover:scale-105 transition-all duration-300 text-base">
              Get Free Consultation <FaArrowRight className="text-sm" />
            </Link>
            <Link to="/portfolio"
              className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-8 py-4 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all duration-300 text-base">
              <FaPlay className="text-xs" /> View Our Work
            </Link>
          </motion.div>

          {/* Trust badges */}
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.6,delay:0.4}}
            className="flex flex-wrap gap-3">
            {trustBadges.map((badge, i) => (
              <span key={badge} className="flex items-center gap-1.5 text-xs text-gray-400 font-body">
                <FaCheckCircle className="text-brand-green text-xs" /> {badge}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Right — Stats Card */}
        <motion.div initial={{opacity:0,x:50}} animate={{opacity:1,x:0}} transition={{duration:0.8,delay:0.3}}
          className="hidden lg:block relative">
          <div className="relative glass-card p-8 rounded-3xl">
            {/* Glow */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-brand-green/20 to-transparent blur-xl -z-10" />

            <div className="grid grid-cols-2 gap-6 mb-8">
              {[
                {value:'200+', label:'Projects Delivered', icon:'🚀'},
                {value:'150+', label:'Happy Clients', icon:'⭐'},
                {value:'25+', label:'Expert Team', icon:'👥'},
                {value:'5+', label:'Years Experience', icon:'🏆'},
              ].map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-2xl bg-white/5 border border-brand-green/10 hover:border-brand-green/30 transition-colors">
                  <div className="text-2xl mb-1">{stat.icon}</div>
                  <div className="font-heading font-bold text-2xl gradient-text">{stat.value}</div>
                  <div className="text-gray-400 text-xs mt-1 font-body">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Founder card */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-brand-green/10 border border-brand-green/20">
              <img src="/assets/shoaib-latif.jpg" alt="Shoaib Latif" className="w-12 h-12 rounded-full object-cover object-top border-2 border-brand-green" />
              <div>
                <p className="font-heading font-semibold text-white text-sm">Shoaib Latif</p>
                <p className="text-brand-green text-xs">Founder & CEO, NovaPulseMedia</p>
              </div>
              <div className="ml-auto flex gap-1">
                {[1,2,3,4,5].map(s => <span key={s} className="text-yellow-400 text-xs">★</span>)}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div animate={{y:[0,8,0]}} transition={{duration:2,repeat:Infinity}}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-xs font-body">
        <span>Scroll Down</span>
        <div className="w-px h-8 bg-gradient-to-b from-brand-green/50 to-transparent" />
      </motion.div>
    </section>
  )
}
