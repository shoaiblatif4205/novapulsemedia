import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { FaArrowRight, FaArrowLeft, FaChevronRight, FaClock, FaUser, FaCalendar, FaTag, FaFacebook, FaLinkedin, FaTwitter, FaLink } from 'react-icons/fa'
import { blogPosts, getPostBySlug } from '../data/blog'

/* ── Per-post full content ─────────────────────── */
const postContent = {
  'ai-marketing-tools-2025': {
    intro: 'Artificial intelligence is no longer a future concept in marketing — it is happening right now, reshaping how brands attract customers, automate campaigns, and scale growth. In 2025, the agencies and businesses winning the digital game are those embracing AI tools to work smarter, faster, and with better results.',
    sections: [
      { heading: 'Why AI Marketing Tools Matter in 2025', content: 'The digital marketing landscape has become increasingly competitive. Manual campaign management, gut-feel targeting, and one-size-fits-all messaging no longer cut it. AI marketing tools bring data-driven precision to every touchpoint — from predicting which audience will convert to auto-generating ad copy that outperforms human-written alternatives. Businesses using AI in marketing report up to 30% higher efficiency and significantly better ROI across channels.' },
      { heading: '1. AI-Powered Ad Platforms (Meta Advantage+, Google Performance Max)', content: 'Meta Advantage+ and Google Performance Max represent the new era of AI-driven ad management. These platforms use machine learning to automatically optimise budgets, targeting, creative variations, and bidding in real time. Instead of manual audience targeting, the AI continuously tests and learns what works — often outperforming traditional campaign structures significantly. For most businesses, these should be the foundation of paid advertising in 2025.' },
      { heading: '2. ChatGPT & Claude for Content Creation', content: 'AI writing assistants like ChatGPT and Claude have become essential tools for marketing teams. They dramatically accelerate content production — from SEO blog posts and email campaigns to ad copy and social media captions. The key is using them as acceleration tools with human oversight and editing, not as fully autonomous writers. AI-generated content still needs a human touch for brand voice, accuracy, and genuine expertise.' },
      { heading: '3. Jasper AI for Marketing Copy', content: 'Jasper specialises in marketing-specific copy generation. It is trained on high-converting marketing frameworks and templates, making it particularly effective for sales pages, email subject lines, Facebook ad headlines, and product descriptions. With its brand voice feature, it learns your specific tone and style for consistent messaging across campaigns.' },
      { heading: '4. Surfer SEO & Clearscope for Content Optimisation', content: 'Surfer SEO and Clearscope use AI to analyse top-ranking content for any keyword and provide real-time optimisation guidance. They tell you exactly which semantically related terms to include, optimal word counts, heading structures, and content scores — making it significantly easier to create content that ranks. Both tools have become essential for any serious SEO content strategy in 2025.' },
      { heading: '5. HubSpot AI & Salesforce Einstein for CRM', content: 'AI-powered CRM platforms like HubSpot AI and Salesforce Einstein automate lead scoring, predict customer churn, personalise email sequences, and surface the best leads for sales teams. In 2025, using AI for CRM means your sales team spends time on the highest-value prospects while automation handles nurturing the rest through the funnel.' },
      { heading: 'How to Implement AI Marketing Tools Effectively', content: 'The businesses seeing the best results from AI marketing tools treat AI as an enhancer of human strategy, not a replacement. Start with one tool that addresses your biggest challenge — whether that is content production, ad optimisation, or lead scoring. Test it for 30-60 days, measure impact, and then expand. The learning curve is real, but the competitive advantage for early adopters is significant.' },
    ],
    conclusion: 'AI marketing tools in 2025 represent the single biggest leverage point for digital marketers and business owners. Those who integrate them strategically will outperform competitors working with outdated, manual approaches. Start with the tools most aligned with your current bottlenecks and build from there.',
  },
}

/* ── Fallback content generator ─────────────────── */
function generateContent(post) {
  return {
    intro: `${post.excerpt} This comprehensive guide covers everything you need to know to implement these strategies effectively in your business.`,
    sections: [
      { heading: 'Why This Matters for Your Business', content: `In today's competitive digital landscape, understanding ${post.title.toLowerCase()} is essential for any business looking to grow online. The strategies covered in this guide are based on real-world experience from NovaPulseMedia's work with 200+ clients across 10+ industries.` },
      { heading: 'The Core Strategy Framework', content: 'Every successful digital marketing strategy starts with a clear framework. You need to understand your audience deeply, identify the channels where they spend time, create content and messaging that resonates, and measure everything to continuously improve. This framework applies regardless of which specific tactics you use.' },
      { heading: 'Implementation Step by Step', content: 'Start by conducting a thorough audit of your current digital presence. Identify what is working, what is not, and where your biggest opportunities lie. Then prioritise the highest-impact actions and build a 90-day execution plan with clear milestones and KPIs. Avoid trying to do everything at once — focused execution beats scattered effort every time.' },
      { heading: 'Common Mistakes to Avoid', content: 'Most businesses fail at digital marketing not because of lack of effort, but because of lack of strategy. The most common mistakes include targeting too broad an audience, creating content without a distribution plan, not tracking conversions properly, and giving up too early before strategies have time to compound. Patience, consistency, and data-driven refinement are the keys to success.' },
      { heading: 'Measuring Success & KPIs', content: 'You cannot improve what you do not measure. Set up proper tracking from day one — Google Analytics 4, Search Console, conversion tracking, and platform-specific analytics. Define your KPIs based on business goals, not vanity metrics. Focus on metrics that directly correlate with revenue: qualified leads, conversion rates, customer acquisition cost, and return on ad spend.' },
      { heading: 'Advanced Tactics for 2025', content: 'Once you have the fundamentals in place, layer in advanced strategies like AI-powered audience targeting, content personalisation, marketing automation, and cross-channel attribution. These tactics amplify the returns from your foundational work and help you scale efficiently as your business grows.' },
    ],
    conclusion: `Implementing these ${post.category} strategies requires commitment, consistency, and a willingness to test and iterate. The businesses that win in digital marketing are not those with the biggest budgets, but those with the clearest strategy and the most disciplined execution. If you need expert guidance, NovaPulseMedia offers a free consultation to help you build a custom plan.`,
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

function formatDate(d) {
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function BlogSingle() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) return <Navigate to="/blog" replace />

  const content = postContent[slug] || generateContent(post)
  const related = blogPosts.filter(p => p.slug !== slug && p.category === post.category).slice(0, 3)
  const fallback = blogPosts.filter(p => p.slug !== slug).slice(0, 3)
  const relatedPosts = related.length >= 2 ? related : fallback

  const shareUrl = `https://novapulsemedia.com.pk/blog/${slug}`

  return (
    <>
      <Helmet>
        <title>{post.title} | NovaPulseMedia Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta name="keywords" content={`${post.category}, digital marketing, ${post.title.toLowerCase()}, NovaPulseMedia blog`} />
        <link rel="canonical" href={shareUrl} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:image" content={post.image} />
        <meta property="og:url" content={shareUrl} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.excerpt} />
        <meta name="twitter:image" content={post.image} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "headline": post.title,
          "description": post.excerpt,
          "image": post.image,
          "datePublished": post.date,
          "author": { "@type": "Person", "name": post.author, "worksFor": { "@type": "Organization", "name": "NovaPulseMedia" } },
          "publisher": { "@type": "Organization", "name": "NovaPulseMedia", "logo": { "@type": "ImageObject", "url": "https://novapulsemedia.com.pk/assets/logo.png" } },
          "url": shareUrl,
          "articleSection": post.category,
        })}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative pt-28 pb-0 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-brand-green/6 blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 pb-0">
          {/* Breadcrumb */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-sm text-gray-500 font-body mb-8 flex-wrap">
            <Link to="/" className="hover:text-brand-green transition-colors">Home</Link>
            <FaChevronRight className="text-xs" />
            <Link to="/blog" className="hover:text-brand-green transition-colors">Blog</Link>
            <FaChevronRight className="text-xs" />
            <span className="text-brand-green line-clamp-1">{post.title}</span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-heading font-semibold bg-brand-green/15 border border-brand-green/30 text-brand-green">
                <FaTag className="text-[10px]" /> {post.category}
              </span>
            </div>
            <h1 className="font-heading font-bold text-3xl lg:text-5xl text-white mb-5 leading-tight">{post.title}</h1>
            <p className="text-gray-400 font-body text-lg leading-relaxed mb-6">{post.excerpt}</p>

            {/* Author + meta row */}
            <div className="flex flex-wrap items-center gap-5 pb-8 border-b border-white/10">
              <div className="flex items-center gap-3">
                <img src="/assets/shoaib-latif.jpg" alt={post.author} className="w-10 h-10 rounded-full object-cover object-top border-2 border-brand-green" />
                <div>
                  <p className="font-heading font-semibold text-white text-sm">{post.author}</p>
                  <p className="text-brand-green text-xs">Founder & CEO, NovaPulseMedia</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-gray-500 text-xs font-body">
                <span className="flex items-center gap-1.5"><FaCalendar className="text-brand-green" /> {formatDate(post.date)}</span>
                <span className="flex items-center gap-1.5"><FaClock className="text-brand-green" /> {post.readTime} read</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Cover image */}
      <div className="max-w-4xl mx-auto px-6 -mt-2 mb-0">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          <div className="relative rounded-3xl overflow-hidden h-72 lg:h-96 shadow-brand-lg">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/30 to-transparent" />
          </div>
        </motion.div>
      </div>

      {/* Article content + sidebar */}
      <section className="section-padding bg-brand-navy">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">

            {/* Article */}
            <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
              className="lg:col-span-2">
              {/* Intro */}
              <p className="text-gray-300 font-body text-base leading-relaxed mb-8 text-lg border-l-4 border-brand-green pl-5 italic">
                {content.intro}
              </p>

              {/* Sections */}
              {content.sections.map((section, i) => (
                <div key={i} className="mb-8">
                  <h2 className="font-heading font-bold text-white text-xl lg:text-2xl mb-3">{section.heading}</h2>
                  <p className="text-gray-400 font-body text-sm leading-relaxed">{section.content}</p>
                </div>
              ))}

              {/* Conclusion */}
              <div className="glass-card p-6 border-brand-green/30 mt-10">
                <h3 className="font-heading font-bold text-white text-lg mb-2">Conclusion</h3>
                <p className="text-gray-400 font-body text-sm leading-relaxed">{content.conclusion}</p>
              </div>

              {/* Share */}
              <div className="mt-10 pt-8 border-t border-white/10">
                <p className="font-heading font-semibold text-white text-sm mb-4">Share this article</p>
                <div className="flex gap-3">
                  {[
                    { Icon: FaFacebook, label: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, color: '#1877F2' },
                    { Icon: FaLinkedin, label: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, color: '#0A66C2' },
                    { Icon: FaTwitter, label: 'Twitter', href: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${encodeURIComponent(post.title)}`, color: '#1DA1F2' },
                  ].map(({ Icon, label, href, color }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-gray-400 text-xs font-body hover:text-white hover:border-white/30 transition-all">
                      <Icon style={{ color }} /> {label}
                    </a>
                  ))}
                  <button onClick={() => navigator.clipboard.writeText(shareUrl)}
                    className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 text-gray-400 text-xs font-body hover:text-brand-green hover:border-brand-green/40 transition-all">
                    <FaLink /> Copy Link
                  </button>
                </div>
              </div>

              {/* Author bio */}
              <div className="mt-10 glass-card p-6 flex gap-5 items-start">
                <img src="/assets/shoaib-latif.jpg" alt={post.author} className="w-16 h-16 rounded-full object-cover object-top border-2 border-brand-green shrink-0" />
                <div>
                  <p className="font-heading font-bold text-white text-base">{post.author}</p>
                  <p className="text-brand-green text-xs mb-2">Founder & CEO, NovaPulseMedia</p>
                  <p className="text-gray-400 text-sm font-body leading-relaxed">Shoaib Latif is the founder of NovaPulseMedia — an AI-powered digital marketing agency helping businesses worldwide grow through innovative strategies, SEO, content marketing, and performance advertising.</p>
                </div>
              </div>
            </motion.article>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* CTA */}
              <div className="glass-card p-6 border-brand-green/20 sticky top-28">
                <p className="font-heading font-bold text-white text-base mb-2">Free Consultation</p>
                <p className="text-gray-400 text-sm font-body mb-4 leading-relaxed">Need help implementing these strategies? Our experts are ready to build a custom plan for your business.</p>
                <Link to="/contact" className="block text-center gradient-bg text-white font-heading font-semibold py-3 rounded-full hover:shadow-brand transition-all text-sm mb-3">
                  Book Free Call
                </Link>
                <Link to="/services" className="block text-center border border-brand-green/30 text-brand-green font-heading font-semibold py-2.5 rounded-full hover:bg-brand-green/10 transition-all text-sm">
                  View Our Services
                </Link>
              </div>

              {/* Recent posts */}
              <div className="glass-card p-6">
                <h3 className="font-heading font-semibold text-white text-sm mb-4 uppercase tracking-wide">Recent Articles</h3>
                <div className="space-y-4">
                  {blogPosts.filter(p => p.slug !== slug).slice(0, 4).map(p => (
                    <Link key={p.id} to={`/blog/${p.slug}`} className="flex gap-3 group">
                      <img src={p.image} alt={p.title} className="w-14 h-14 rounded-xl object-cover shrink-0 group-hover:opacity-80 transition-opacity" />
                      <div>
                        <p className="text-xs text-brand-green font-heading font-semibold mb-0.5">{p.category}</p>
                        <p className="text-gray-300 text-xs font-body leading-snug group-hover:text-brand-green transition-colors line-clamp-2">{p.title}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related posts */}
      <section className="section-padding bg-brand-navyMid">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <SectionBadge>Keep Reading</SectionBadge>
            <h2 className="font-heading font-bold text-2xl lg:text-3xl text-white">Related <span className="gradient-text">Articles</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {relatedPosts.map((p, i) => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -5 }} className="group glass-card overflow-hidden hover:border-brand-green/40 transition-all">
                <div className="relative h-44 overflow-hidden">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-heading font-semibold bg-brand-green/20 border border-brand-green/30 text-brand-green">{p.category}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-gray-500 text-xs font-body mb-2">
                    <FaClock className="text-brand-green text-[10px]" /> {p.readTime}
                  </div>
                  <h3 className="font-heading font-bold text-white text-sm mb-3 line-clamp-2 group-hover:text-brand-green transition-colors">{p.title}</h3>
                  <Link to={`/blog/${p.slug}`} className="inline-flex items-center gap-1.5 text-brand-green text-xs font-heading font-semibold group-hover:gap-2.5 transition-all">
                    Read More <FaArrowRight className="text-[10px]" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/blog" className="inline-flex items-center gap-2 border-2 border-brand-green text-brand-green font-heading font-semibold px-8 py-3.5 rounded-full hover:bg-brand-green hover:text-white transition-all">
              View All Articles <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}