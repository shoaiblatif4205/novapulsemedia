import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import {
  FaArrowRight, FaCheckCircle, FaChevronRight, FaRobot,
  FaSearch, FaCode, FaPalette, FaPen, FaVideo, FaArrowLeft
} from 'react-icons/fa'
import { serviceCategories, getServiceBySlug } from '../data/services'

const iconMap = { FaRobot, FaSearch, FaCode, FaPalette, FaPen, FaVideo }

const serviceDetails = {
  'ai-digital-marketing': {
    tagline: 'Smarter Marketing. Better ROI.',
    heroDesc: 'We combine machine learning, automation, and data analytics to supercharge your campaigns across every digital channel — delivering measurable results at scale.',
    longDesc: 'Our AI Digital Marketing service goes far beyond traditional marketing. We leverage cutting-edge AI tools to analyse audience behaviour, automate campaign decisions, personalise messaging, and continuously optimise for maximum ROI. From social media management and PPC to email funnels and lead generation — every channel is run with precision and intelligence backed by real data.',
    benefits: ['Higher ROAS on every ad spend', 'AI-powered audience targeting & segmentation', 'Real-time campaign monitoring & optimisation', 'Automated lead nurturing funnels', 'Multi-channel campaign management', 'Monthly performance reporting & strategy reviews'],
    process: [
      { step: '01', title: 'Discovery & Research', desc: 'We analyse your audience, competitors, and current marketing performance to identify high-impact opportunities.' },
      { step: '02', title: 'AI Strategy Build', desc: 'Our team designs a data-driven, AI-assisted marketing strategy tailored to your goals and budget.' },
      { step: '03', title: 'Creative Production', desc: 'We produce compelling ad creatives, copy, and landing pages optimised for conversion.' },
      { step: '04', title: 'Campaign Launch', desc: 'Campaigns go live with full tracking setup, UTM parameters, and conversion event monitoring.' },
      { step: '05', title: 'Optimise & Scale', desc: 'Continuous A/B testing, bid optimisation, and audience refinement for peak performance and ROI growth.' },
    ],
    faqs: [
      { q: 'Which platforms do you run ads on?', a: 'We manage campaigns on Google Ads, Meta (Facebook & Instagram), TikTok, LinkedIn, YouTube, and more — based on where your audience is.' },
      { q: 'What budget do I need to get started?', a: 'We work with budgets of all sizes. We will recommend an ad spend based on your industry and goals during our free consultation.' },
      { q: 'How long before I see results?', a: 'Most campaigns show measurable results within the first 2–4 weeks. Full optimisation typically takes 60–90 days.' },
    ],
    image: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?w=800&q=80',
  },
  'seo': {
    tagline: 'Rank Higher. Get Found. Grow Faster.',
    heroDesc: 'Full-spectrum SEO that dominates Google search results and AI-generated answers — from technical audits to link building, AEO, and GEO optimisation.',
    longDesc: 'Our SEO service covers every dimension of search optimisation. We start with a comprehensive technical audit, fix site health issues, build a strategic keyword map, optimise every page for relevance and intent, and execute a white-hat link building programme. Beyond traditional SEO, we also optimise for Answer Engine Optimisation (AEO) to capture featured snippets and voice search, and Generative Engine Optimisation (GEO) to ensure your brand appears in ChatGPT, Perplexity, and Google AI Overviews.',
    benefits: ['Page-1 Google rankings for target keywords', 'Technical SEO & Core Web Vitals fixes', 'AEO for featured snippets & voice search', 'GEO for ChatGPT, Perplexity & AI Overview', 'Authority link building & digital PR', 'Monthly keyword ranking & traffic reports'],
    process: [
      { step: '01', title: 'Full SEO Audit', desc: 'We conduct a comprehensive audit covering technical health, on-page issues, backlink profile, and keyword gaps.' },
      { step: '02', title: 'Keyword Strategy', desc: 'Deep keyword research to identify high-intent, high-volume opportunities with attainable ranking difficulty.' },
      { step: '03', title: 'On-Page & Technical', desc: 'We optimise every page — titles, meta, headings, content, schema markup, speed, and Core Web Vitals.' },
      { step: '04', title: 'Link Building', desc: 'White-hat outreach, digital PR, and content-driven link acquisition to build domain authority.' },
      { step: '05', title: 'Reporting & Growth', desc: 'Monthly ranking reports, traffic analysis, and strategy refinement to sustain and grow your rankings.' },
    ],
    faqs: [
      { q: 'How long does SEO take to show results?', a: 'Most clients see meaningful improvements in 3–6 months. Competitive industries may take 6–12 months for significant results.' },
      { q: 'Do you do local SEO?', a: 'Yes. We optimise Google Business Profiles, local citations, and geo-targeted content for businesses targeting local customers.' },
      { q: 'What is the difference between AEO and GEO?', a: 'AEO optimises for Google featured snippets and voice search. GEO optimises for AI tools like ChatGPT and Perplexity that cite brands in their answers.' },
    ],
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80',
  },
  'website-development': {
    tagline: 'Fast. Beautiful. Built to Convert.',
    heroDesc: 'Custom, high-performance websites on WordPress, Shopify, React, and all major platforms — mobile-first, SEO-ready, and optimised for conversions from day one.',
    longDesc: 'We build websites that do more than look good — they generate leads, drive sales, and rank on Google. Every project starts with a discovery session to understand your goals, audience, and brand, followed by custom UI/UX design, expert development, thorough QA testing, and full SEO setup before launch. Whether you need a WordPress business site, Shopify e-commerce store, custom React application, or a simple landing page — we deliver on time, on budget, and beyond expectations.',
    benefits: ['Mobile-first responsive design', 'SEO-optimised from day one', 'Lightning-fast load speeds (90+ PageSpeed)', 'Secure, scalable architecture', 'Easy CMS for content management', 'Post-launch support & maintenance'],
    process: [
      { step: '01', title: 'Discovery', desc: 'We deep-dive into your brand, goals, target audience, and competitors to inform every design and development decision.' },
      { step: '02', title: 'Wireframe & Design', desc: 'Custom UI/UX wireframes and high-fidelity Figma mockups approved before a single line of code is written.' },
      { step: '03', title: 'Development', desc: 'Expert front-end and back-end development with clean, maintainable code and all requested integrations.' },
      { step: '04', title: 'QA & SEO Setup', desc: 'Full cross-device testing, performance optimisation, and technical SEO configuration before launch.' },
      { step: '05', title: 'Launch & Support', desc: 'We manage the launch and provide post-live support, training, and maintenance as needed.' },
    ],
    faqs: [
      { q: 'Which platforms do you build on?', a: 'WordPress, Shopify, Wix, Squarespace, React, HTML/CSS/JS, and custom CMS solutions based on your needs.' },
      { q: 'How long does it take to build a website?', a: 'Simple sites take 2–4 weeks. Complex e-commerce or custom builds typically take 6–12 weeks depending on scope.' },
      { q: 'Do you provide website maintenance?', a: 'Yes. We offer monthly maintenance plans covering security updates, backups, speed monitoring, and content updates.' },
    ],
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80',
  },
  'design': {
    tagline: 'Design That Makes People Stop Scrolling.',
    heroDesc: 'Stunning brand identities, UI/UX designs, and visual assets that communicate your value, captivate your audience, and convert across every touchpoint.',
    longDesc: 'Great design is more than aesthetics — it is strategy made visible. Our design team creates brand identities that stand out, UI/UX experiences that convert, and marketing visuals that stop scrolling. Every design decision is rooted in your brand goals, target audience psychology, and conversion principles. From logo and brand guide to full website UI and social media templates — we build a complete visual language for your business.',
    benefits: ['Memorable brand identity & logo systems', 'Conversion-focused UI/UX for websites & apps', 'Consistent visual language across all channels', 'Social media templates & content designs', 'Brand guidelines document for consistency', 'Fast turnaround with unlimited revisions'],
    process: [
      { step: '01', title: 'Brand Discovery', desc: 'We learn your brand personality, audience, competitors, and visual preferences through a structured discovery session.' },
      { step: '02', title: 'Concept & Mood Board', desc: 'We present 2–3 distinct creative directions with mood boards before moving into design production.' },
      { step: '03', title: 'Design Production', desc: 'Full design execution in Figma including logo, colours, typography, and all requested deliverables.' },
      { step: '04', title: 'Revisions', desc: 'We refine based on your feedback across multiple revision rounds until you are completely satisfied.' },
      { step: '05', title: 'Final Delivery', desc: 'All final files delivered in every required format (SVG, PNG, PDF, Figma) with a brand guidelines document.' },
    ],
    faqs: [
      { q: 'What is included in brand identity?', a: 'Logo suite, colour palette, typography system, brand guidelines document, business card, and letterhead design.' },
      { q: 'How many revision rounds do you offer?', a: 'We offer unlimited revisions within the agreed scope until you are 100% satisfied with the final result.' },
      { q: 'Do you design for social media?', a: 'Yes. We create full social media template packs for Instagram, Facebook, LinkedIn, and TikTok.' },
    ],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
  },
  'content': {
    tagline: 'Content That Ranks, Engages & Converts.',
    heroDesc: 'SEO-optimised blog posts, website copy, product descriptions, and thought leadership content that ranks on Google and turns readers into customers.',
    longDesc: 'Our content writing team produces high-quality, expertly researched content that satisfies both search engines and real readers. Every piece is keyword-optimised, structured for featured snippets, written with E-E-A-T principles in mind, and designed to move readers through your funnel. From long-form SEO blog posts and website copywriting to product descriptions and email sequences — we create content that works hard for your business 24/7.',
    benefits: ['Keyword-optimised for target search queries', 'E-E-A-T compliant, authoritative writing', 'AEO-structured for featured snippets', 'Conversion-focused website copywriting', 'Thorough research & fact-checking', 'SEO-formatted with proper heading hierarchy'],
    process: [
      { step: '01', title: 'Keyword & Topic Research', desc: 'We identify high-intent keywords and content gaps that represent the best ranking and conversion opportunities.' },
      { step: '02', title: 'Content Brief', desc: 'A detailed brief is created covering target keywords, search intent, structure, word count, and key points to cover.' },
      { step: '03', title: 'Expert Writing', desc: 'Our specialist writers produce thoroughly researched, engaging content tailored to your audience and brand voice.' },
      { step: '04', title: 'SEO Optimisation', desc: 'Content is optimised for keyword placement, heading structure, internal linking, meta tags, and featured snippet eligibility.' },
      { step: '05', title: 'Delivery & Publishing', desc: 'Final content delivered on schedule, ready to publish or uploaded directly to your CMS.' },
    ],
    faqs: [
      { q: 'What types of content do you write?', a: 'Blog posts, website copy, landing pages, product descriptions, email sequences, social media captions, press releases, and more.' },
      { q: 'How long are your blog posts?', a: 'We typically write 1,000–3,000+ word articles depending on the keyword competitiveness and content goals.' },
      { q: 'Do you write in multiple languages?', a: 'Currently we specialise in English content. Contact us for multilingual content requirements.' },
    ],
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80',
  },
  'video': {
    tagline: 'Video Content That Stops the Scroll.',
    heroDesc: 'Professional Reels, TikToks, YouTube videos, and short-form content that builds brand awareness, drives engagement, and converts viewers into customers.',
    longDesc: 'Video is the most powerful content format on the internet — and our video editing team helps your brand leverage it fully. We transform your raw footage, scripts, and brand assets into polished, platform-optimised video content that performs. From trending Instagram Reels and TikTok videos to long-form YouTube edits and promotional brand films — we edit with purpose, creativity, and a deep understanding of what works on each platform.',
    benefits: ['Platform-optimised formats & aspect ratios', 'Trending hooks & storytelling structures', 'Professional captions & graphic overlays', 'Motion graphics & brand animations', 'Fast turnaround — 24–48hr for short-form', 'Unlimited revision rounds'],
    process: [
      { step: '01', title: 'Creative Brief', desc: 'We review your raw footage, brand assets, and goals to align on the creative direction and style.' },
      { step: '02', title: 'Scripting (if needed)', desc: 'For scripted content, we write platform-optimised scripts with strong hooks and clear calls to action.' },
      { step: '03', title: 'Editing', desc: 'Professional editing with colour grading, audio mixing, transitions, captions, and graphic overlays.' },
      { step: '04', title: 'Platform Formatting', desc: 'Final export in the correct resolution, aspect ratio, and file format for each target platform.' },
      { step: '05', title: 'Delivery & Revisions', desc: 'Files delivered via Google Drive or direct upload with revision rounds included.' },
    ],
    faqs: [
      { q: 'What video formats do you produce?', a: 'Instagram Reels, TikTok videos, YouTube long-form, YouTube Shorts, Facebook videos, promotional brand films, and ads.' },
      { q: 'Do I need to provide the raw footage?', a: 'Yes, you provide the raw footage. We handle all editing, graphics, captions, and formatting. We can also source stock footage if needed.' },
      { q: 'How fast is the turnaround?', a: 'Short-form Reels/TikToks: 24–48 hours. YouTube videos: 3–5 business days. Longer projects vary by scope.' },
    ],
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80',
  },
}

function SectionBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-widest uppercase text-brand-green border border-brand-green/30 bg-brand-green/10 mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
      {children}
    </span>
  )
}

export default function ServiceSingle() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)
  const details = serviceDetails[slug]

  if (!service) return <Navigate to="/services" replace />

  const Icon = iconMap[service.icon] || FaRobot
  const otherServices = serviceCategories.filter(s => s.slug !== slug)

  return (
    <>
      <Helmet>
        <title>{service.title} Services — NovaPulseMedia</title>
        <meta name="description" content={`${service.shortDesc} Get expert ${service.title} services from NovaPulseMedia. Free consultation available.`} />
        <link rel="canonical" href={`https://novapulsemedia.com.pk/services/${slug}`} />
        <meta property="og:title" content={`${service.title} — NovaPulseMedia`} />
        <meta property="og:description" content={service.shortDesc} />
        <meta property="og:url" content={`https://novapulsemedia.com.pk/services/${slug}`} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": service.title,
          "description": details?.longDesc || service.shortDesc,
          "provider": { "@type": "Organization", "name": "NovaPulseMedia", "url": "https://novapulsemedia.com.pk" },
          "url": `https://novapulsemedia.com.pk/services/${slug}`,
          "serviceType": service.title,
        })}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative pt-28 pb-20 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-brand-green/8 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full bg-brand-dark/8 blur-3xl" />
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(rgba(66,196,139,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(66,196,139,0.3) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>
        <div className="relative max-w-7xl mx-auto px-6">
          {/* Breadcrumb */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-sm text-gray-500 font-body mb-8">
            <Link to="/" className="hover:text-brand-green transition-colors">Home</Link>
            <FaChevronRight className="text-xs" />
            <Link to="/services" className="hover:text-brand-green transition-colors">Services</Link>
            <FaChevronRight className="text-xs" />
            <span className="text-brand-green">{service.title}</span>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: `${service.color}18`, border: `1px solid ${service.color}30` }}>
                  <Icon size={28} style={{ color: service.color }} />
                </div>
                <SectionBadge>{service.title}</SectionBadge>
              </div>
              <h1 className="font-heading font-bold text-4xl lg:text-5xl text-white mb-4 leading-tight">
                {details?.tagline || service.title}
              </h1>
              <p className="text-gray-400 font-body text-lg leading-relaxed mb-8">{details?.heroDesc || service.shortDesc}</p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-8 py-3.5 rounded-full hover:shadow-brand hover:scale-105 transition-all">
                  Get Free Quote <FaArrowRight />
                </Link>
                <Link to="/services" className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-6 py-3.5 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all">
                  <FaArrowLeft className="text-sm" /> All Services
                </Link>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <div className="relative rounded-3xl overflow-hidden h-80">
                <img src={details?.image} alt={service.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Overview + Benefits */}
      <section className="section-padding bg-brand-navyMid">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <SectionBadge>Overview</SectionBadge>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white mb-4">What We Deliver</h2>
            <p className="text-gray-400 font-body text-sm leading-relaxed">{details?.longDesc}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
            <SectionBadge>Benefits</SectionBadge>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white mb-4">Key Benefits</h2>
            <ul className="space-y-3">
              {(details?.benefits || []).map((b, i) => (
                <motion.li key={b} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.06 }}
                  className="flex items-start gap-3 text-sm text-gray-300 font-body">
                  <FaCheckCircle className="text-brand-green mt-0.5 shrink-0" /> {b}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Sub-services */}
      <section className="section-padding bg-brand-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <SectionBadge>What's Included</SectionBadge>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white">All <span className="gradient-text">{service.title}</span> Sub-Services</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {service.subServices.map((sub, i) => (
              <motion.div key={sub.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.04 }}
                whileHover={{ y: -3 }}
                className="glass-card p-4 flex items-center gap-3 hover:border-brand-green/40 transition-all group cursor-default">
                <div className="w-2 h-2 rounded-full bg-brand-green/50 group-hover:bg-brand-green transition-colors shrink-0" />
                <span className="text-gray-300 text-sm font-body group-hover:text-white transition-colors">{sub.title}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-brand-navyMid">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <SectionBadge>How We Work</SectionBadge>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white">Our <span className="gradient-text">Step-by-Step Process</span></h2>
          </div>
          <div className="space-y-5">
            {(details?.process || []).map((step, i) => (
              <motion.div key={step.step} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-start gap-5 glass-card p-6 hover:border-brand-green/30 transition-all">
                <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center shrink-0 font-heading font-bold text-white text-sm">
                  {step.step}
                </div>
                <div>
                  <h3 className="font-heading font-bold text-white text-base mb-1">{step.title}</h3>
                  <p className="text-gray-400 text-sm font-body leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      {details?.faqs && (
        <section className="section-padding bg-brand-navy">
          <div className="max-w-3xl mx-auto px-6">
            <div className="text-center mb-10">
              <SectionBadge>FAQs</SectionBadge>
              <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white">Common <span className="gradient-text">Questions</span></h2>
            </div>
            <div className="space-y-4">
              {details.faqs.map((faq, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="glass-card p-6 hover:border-brand-green/30 transition-all">
                  <h3 className="font-heading font-semibold text-white text-base mb-2">{faq.q}</h3>
                  <p className="text-gray-400 text-sm font-body leading-relaxed">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Other services */}
      <section className="section-padding bg-brand-navyMid">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <SectionBadge>Explore More</SectionBadge>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white">Other <span className="gradient-text">Services</span></h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {otherServices.map((s, i) => {
              const OtherIcon = iconMap[s.icon] || FaRobot
              return (
                <motion.div key={s.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.06 }}>
                  <Link to={`/services/${s.slug}`} className="flex flex-col items-center gap-3 p-5 glass-card hover:border-brand-green/40 transition-all group text-center">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform" style={{ background: `${s.color}18`, border: `1px solid ${s.color}30` }}>
                      <OtherIcon size={18} style={{ color: s.color }} />
                    </div>
                    <span className="text-gray-300 text-xs font-heading font-semibold group-hover:text-brand-green transition-colors leading-tight">{s.title}</span>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-navy relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-brand-green/8 blur-3xl" />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <SectionBadge>Get Started</SectionBadge>
            <h2 className="font-heading font-bold text-3xl lg:text-4xl text-white mb-4">
              Ready for <span className="gradient-text">{service.title}?</span>
            </h2>
            <p className="text-gray-400 font-body mb-8">Book a free consultation and let our experts build a custom strategy for your business.</p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-10 py-4 rounded-full hover:shadow-brand hover:scale-105 transition-all text-base">
                Get Free Consultation <FaArrowRight />
              </Link>
              <Link to="/portfolio" className="inline-flex items-center gap-2 border-2 border-brand-green/40 text-brand-green font-heading font-semibold px-8 py-4 rounded-full hover:border-brand-green hover:bg-brand-green/10 transition-all text-base">
                See Our Results
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}