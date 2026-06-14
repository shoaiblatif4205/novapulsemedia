import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaFileContract, FaEnvelope } from 'react-icons/fa'

function SectionBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-widest uppercase text-brand-green border border-brand-green/30 bg-brand-green/10 mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse" />
      {children}
    </span>
  )
}

const sections = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    content: [
      { heading: 'Agreement to Terms', text: 'By accessing or using the website novapulsemedia.com.pk or engaging any services provided by NovaPulseMedia, you confirm that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our website or services.' },
      { heading: 'Eligibility', text: 'You must be at least 18 years of age and have the legal authority to enter into a binding agreement on behalf of yourself or the entity you represent. By using our services, you represent and warrant that you meet these requirements.' },
      { heading: 'Updates to Terms', text: 'NovaPulseMedia reserves the right to modify these Terms and Conditions at any time. Changes will be effective immediately upon posting to the website. Your continued use of our services after any changes constitutes your acceptance of the updated terms.' },
    ],
  },
  {
    id: 'services',
    title: '2. Services Provided',
    content: [
      { heading: 'Scope of Services', text: 'NovaPulseMedia provides digital marketing services including but not limited to: AI-powered social media marketing, search engine optimisation (SEO), answer engine optimisation (AEO), generative engine optimisation (GEO), pay-per-click advertising (PPC), website development, UI/UX design, graphic design, content writing, video editing, email marketing, and marketing automation.' },
      { heading: 'Service Customisation', text: 'All services are customised based on the specific needs, goals, and budgets of individual clients. The exact scope, deliverables, timelines, and pricing are outlined in individual service agreements or proposals provided prior to project commencement.' },
      { heading: 'Third-Party Platforms', text: 'Many of our services involve third-party platforms such as Google, Meta, TikTok, LinkedIn, WordPress, and Shopify. We are not responsible for changes in policies, algorithms, pricing, or availability of these third-party platforms that may affect campaign performance or deliverables.' },
    ],
  },
  {
    id: 'client-obligations',
    title: '3. Client Obligations',
    content: [
      { heading: 'Accurate Information', text: 'Clients agree to provide accurate, complete, and up-to-date information required for the delivery of services. NovaPulseMedia shall not be liable for any issues arising from inaccurate or incomplete information provided by the client.' },
      { heading: 'Timely Approvals', text: 'Clients are responsible for providing timely feedback, approvals, and required materials (such as logos, images, brand assets, and access credentials) as needed. Delays caused by the client may affect project timelines and deliverables.' },
      { heading: 'Platform Access', text: 'When required, clients agree to provide necessary access to their digital accounts, ad platforms, analytics tools, websites, or CMS systems. All access credentials shared with NovaPulseMedia will be kept strictly confidential.' },
      { heading: 'Legal Compliance', text: 'Clients are responsible for ensuring that all content, products, and services they promote comply with applicable laws and regulations. NovaPulseMedia will not knowingly create or distribute content that is illegal, defamatory, or misleading.' },
    ],
  },
  {
    id: 'payment',
    title: '4. Payment Terms',
    content: [
      { heading: 'Fees & Invoicing', text: 'Service fees are agreed upon in advance and outlined in individual proposals or service agreements. Invoices are issued as per the agreed payment schedule — which may be monthly retainers, project-based milestones, or one-time payments depending on the engagement type.' },
      { heading: 'Payment Due Dates', text: 'Payments are due within the timeframe specified on each invoice. Late payments may result in suspension of active services until the outstanding balance is settled. NovaPulseMedia reserves the right to charge a late payment fee for overdue invoices.' },
      { heading: 'Ad Spend', text: 'For paid advertising services, ad spend budgets are separate from agency service fees. Clients are responsible for funding their own advertising accounts directly on platforms such as Google Ads and Meta Ads Manager. NovaPulseMedia does not take a percentage of ad spend unless explicitly agreed otherwise.' },
      { heading: 'Refunds', text: 'Due to the time and resources invested in delivering digital marketing services, all payments are generally non-refundable once work has commenced. Specific refund provisions may be outlined in individual client agreements. Any disputes should be raised within 7 days of invoice receipt.' },
    ],
  },
  {
    id: 'intellectual-property',
    title: '5. Intellectual Property',
    content: [
      { heading: 'Client Ownership', text: 'Upon full payment of all outstanding fees, clients own the rights to all final deliverables created specifically for them, including website designs, written content, graphic designs, and video edits.' },
      { heading: 'NovaPulseMedia IP', text: 'NovaPulseMedia retains ownership of all proprietary tools, methodologies, frameworks, templates, processes, and pre-existing intellectual property used in the delivery of services. These are licensed to clients for the duration of the engagement, not transferred.' },
      { heading: 'Portfolio Rights', text: 'Unless explicitly requested otherwise in writing, NovaPulseMedia reserves the right to showcase completed client projects in our portfolio, case studies, website, and marketing materials. Client names or identifying details may be anonymised upon request.' },
      { heading: 'Third-Party Assets', text: 'If third-party assets such as stock images, fonts, or plugins are used in deliverables, their use is subject to the respective licence terms. Clients are responsible for obtaining any necessary additional licences for commercial use beyond the scope agreed.' },
    ],
  },
  {
    id: 'confidentiality',
    title: '6. Confidentiality',
    content: [
      { heading: 'Mutual Confidentiality', text: 'Both NovaPulseMedia and the client agree to keep confidential all proprietary and sensitive information shared during the course of the engagement, including business strategies, financial data, campaign performance data, and technical information.' },
      { heading: 'Non-Disclosure', text: 'Confidential information will not be disclosed to any third party without prior written consent, except where required by law or where the information is already publicly available through no fault of the receiving party.' },
      { heading: 'Duration', text: 'Confidentiality obligations survive the termination of any service agreement and remain in effect indefinitely or for the period specified in individual client contracts.' },
    ],
  },
  {
    id: 'results-disclaimer',
    title: '7. Results & Performance Disclaimer',
    content: [
      { heading: 'No Guaranteed Results', text: 'While NovaPulseMedia employs best-in-class strategies and works diligently to achieve agreed objectives, we cannot guarantee specific results such as particular search engine rankings, ad performance metrics, follower counts, or revenue outcomes. Digital marketing results are influenced by many external factors beyond our control.' },
      { heading: 'Algorithm Changes', text: 'Search engine and social media platform algorithms change frequently. NovaPulseMedia is not responsible for fluctuations in performance caused by algorithm updates, platform policy changes, market conditions, or competitive landscape changes.' },
      { heading: 'Best Efforts', text: 'We commit to applying our expertise, industry knowledge, and full professional effort to every engagement. All strategies are based on current best practices and data-driven insights at the time of implementation.' },
    ],
  },
  {
    id: 'termination',
    title: '8. Termination of Services',
    content: [
      { heading: 'Client Termination', text: 'Clients may terminate services by providing written notice as specified in their individual service agreement — typically 30 days written notice for monthly retainers. Any outstanding invoices for work completed up to the termination date remain due and payable.' },
      { heading: 'NovaPulseMedia Termination', text: 'NovaPulseMedia reserves the right to terminate services immediately if a client violates these Terms and Conditions, engages in unethical or illegal practices, or fails to make payment after reasonable notice.' },
      { heading: 'Effect of Termination', text: 'Upon termination, NovaPulseMedia will provide the client with all final deliverables completed and paid for up to the termination date. Access to any tools, accounts, or platforms managed by NovaPulseMedia on the client\'s behalf will be transferred back promptly.' },
    ],
  },
  {
    id: 'limitation-liability',
    title: '9. Limitation of Liability',
    content: [
      { heading: 'Liability Cap', text: 'To the maximum extent permitted by applicable law, NovaPulseMedia\'s total liability for any claims arising out of or related to our services shall not exceed the total fees paid by the client in the three months preceding the claim.' },
      { heading: 'Exclusion of Damages', text: 'NovaPulseMedia shall not be liable for any indirect, incidental, special, consequential, or punitive damages including loss of profits, revenue, data, or business opportunities, even if we have been advised of the possibility of such damages.' },
      { heading: 'Force Majeure', text: 'NovaPulseMedia shall not be liable for any failure or delay in performance caused by circumstances beyond our reasonable control, including natural disasters, internet outages, government actions, or third-party platform failures.' },
    ],
  },
  {
    id: 'governing-law',
    title: '10. Governing Law & Disputes',
    content: [
      { heading: 'Governing Law', text: 'These Terms and Conditions are governed by and construed in accordance with the laws of Pakistan. Any disputes arising from or related to these terms or our services shall be subject to the jurisdiction of the courts of Lahore, Pakistan.' },
      { heading: 'Dispute Resolution', text: 'In the event of a dispute, both parties agree to first attempt resolution through good-faith negotiation. If a resolution cannot be reached within 30 days, the dispute may be escalated to formal legal proceedings or alternative dispute resolution as agreed by both parties.' },
      { heading: 'Severability', text: 'If any provision of these Terms and Conditions is found to be invalid or unenforceable, the remaining provisions shall continue in full force and effect.' },
    ],
  },
  {
    id: 'contact',
    title: '11. Contact Information',
    content: [
      { heading: 'Questions & Concerns', text: 'If you have any questions about these Terms and Conditions, wish to discuss a specific provision, or need to raise a concern, please contact us using the details below. We aim to respond to all enquiries within 24 business hours.' },
    ],
  },
]

export default function Terms() {
  return (
    <>
      <Helmet>
        <title>Terms & Conditions — NovaPulseMedia</title>
        <meta name="description" content="Read NovaPulseMedia's Terms and Conditions governing the use of our website and digital marketing services. Understand your rights and obligations." />
        <link rel="canonical" href="https://novapulsemedia.com.pk/terms" />
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      {/* Hero */}
      <section className="relative pt-28 pb-16 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-brand-green/6 blur-3xl" />
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: 'linear-gradient(rgba(66,196,139,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(66,196,139,0.3) 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl gradient-bg mb-6 shadow-brand">
              <FaFileContract size={24} className="text-white" />
            </div>
            <SectionBadge>Legal</SectionBadge>
            <h1 className="font-heading font-bold text-4xl lg:text-5xl text-white mb-4 leading-tight">
              Terms & <span className="gradient-text">Conditions</span>
            </h1>
            <p className="text-gray-400 font-body text-base leading-relaxed max-w-2xl mx-auto">
              Please read these Terms and Conditions carefully before using our website or engaging our digital marketing services. These terms govern your relationship with NovaPulseMedia.
            </p>
            <div className="mt-5 flex flex-wrap gap-4 justify-center text-sm text-gray-500 font-body">
              <span>📅 Last Updated: January 1, 2025</span>
              <span>·</span>
              <span>🌐 Effective: January 1, 2025</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-brand-navyMid">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-4 gap-10">

          {/* Sticky TOC */}
          <motion.aside initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="hidden lg:block">
            <div className="glass-card p-5 sticky top-28">
              <h3 className="font-heading font-bold text-white text-sm mb-4 uppercase tracking-wide">Contents</h3>
              <nav className="space-y-1">
                {sections.map((s, i) => (
                  <a key={s.id} href={`#${s.id}`}
                    className="flex items-start gap-2 py-1.5 text-xs text-gray-400 hover:text-brand-green transition-colors font-body group">
                    <span className="text-brand-green/40 group-hover:text-brand-green transition-colors font-heading font-bold shrink-0">{i + 1}.</span>
                    {s.title.replace(/^\d+\.\s/, '')}
                  </a>
                ))}
              </nav>
            </div>
          </motion.aside>

          {/* Main content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Intro */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.4 }}
              className="glass-card p-6 border-brand-green/20">
              <p className="text-gray-300 font-body text-sm leading-relaxed">
                These Terms and Conditions ("Terms") constitute a legally binding agreement between you and <span className="text-white font-semibold">NovaPulseMedia</span> ("Company," "we," "us," or "our"), governing your access to and use of <span className="text-brand-green font-semibold">novapulsemedia.com.pk</span> and all related services. By using our website or services, you agree to these Terms in full.
              </p>
            </motion.div>

            {/* Sections */}
            {sections.map((section) => (
              <motion.div key={section.id} id={section.id}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4 }}
                className="glass-card p-7 hover:border-brand-green/20 transition-all scroll-mt-28">
                <h2 className="font-heading font-bold text-white text-lg mb-5 pb-3 border-b border-white/10">
                  {section.title}
                </h2>
                <div className="space-y-5">
                  {section.content.map((item) => (
                    <div key={item.heading}>
                      <h3 className="font-heading font-semibold text-brand-green text-sm mb-1.5">{item.heading}</h3>
                      <p className="text-gray-400 font-body text-sm leading-relaxed">{item.text}</p>
                    </div>
                  ))}
                </div>

                {/* Contact block */}
                {section.id === 'contact' && (
                  <div className="mt-5 p-5 rounded-xl bg-brand-green/10 border border-brand-green/20 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-body text-gray-300">
                      <FaEnvelope className="text-brand-green shrink-0" />
                      <a href="mailto:info@novapulsemedia.com.pk" className="text-brand-green hover:underline">info@novapulsemedia.com.pk</a>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-body text-gray-300">
                      <span className="text-brand-green shrink-0">📞</span>
                      <a href="tel:+923319102000" className="text-brand-green hover:underline">+92 331 9102000</a>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-body text-gray-300">
                      <span className="text-brand-green shrink-0">📞</span>
                      <a href="tel:+923226807500" className="text-brand-green hover:underline">+92 322 6807500</a>
                    </div>
                    <div className="flex items-center gap-2 text-sm font-body text-gray-300">
                      <span className="text-brand-green shrink-0">🌐</span>
                      <span>novapulsemedia.com.pk · Lahore, Pakistan</span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}

            {/* Bottom CTA */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.4 }}
              className="glass-card p-7 border-brand-green/20 text-center">
              <h3 className="font-heading font-bold text-white text-lg mb-2">Have Questions About Our Terms?</h3>
              <p className="text-gray-400 font-body text-sm mb-5">Our team is happy to clarify any aspect of these Terms and Conditions.</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/contact"
                  className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-7 py-3 rounded-full hover:shadow-brand hover:scale-105 transition-all text-sm">
                  Contact Us <FaArrowRight />
                </Link>
                <Link to="/privacy-policy"
                  className="inline-flex items-center gap-2 border border-brand-green/40 text-brand-green font-heading font-semibold px-6 py-3 rounded-full hover:bg-brand-green/10 transition-all text-sm">
                  Privacy Policy
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}