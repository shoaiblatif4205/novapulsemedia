import { motion } from 'framer-motion'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaShieldAlt, FaEnvelope } from 'react-icons/fa'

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
    id: 'information-we-collect',
    title: '1. Information We Collect',
    content: [
      { heading: 'Personal Information', text: 'When you contact us, request a consultation, or fill out any form on our website, we may collect personal information including your full name, email address, phone number, company name, and website URL.' },
      { heading: 'Usage Data', text: 'We automatically collect certain information when you visit our website, including your IP address, browser type and version, pages visited, time and date of your visit, time spent on pages, and referring URLs.' },
      { heading: 'Cookies & Tracking', text: 'We use cookies and similar tracking technologies to enhance your browsing experience, analyse site traffic, and understand how visitors use our website. You can control cookie preferences through your browser settings.' },
      { heading: 'Communication Data', text: 'If you email or contact us, we retain the content of your messages and our responses for service quality and record-keeping purposes.' },
    ],
  },
  {
    id: 'how-we-use',
    title: '2. How We Use Your Information',
    content: [
      { heading: 'Service Delivery', text: 'To respond to your inquiries, provide digital marketing consultations, deliver the services you have requested, and manage your client relationship with NovaPulseMedia.' },
      { heading: 'Communication', text: 'To send you important updates about our services, respond to your questions, and share relevant marketing insights or offers you have opted into. You can unsubscribe at any time.' },
      { heading: 'Website Improvement', text: 'To analyse usage patterns, identify areas for improvement, fix technical issues, and optimise your browsing experience on novapulsemedia.com.pk.' },
      { heading: 'Legal Compliance', text: 'To comply with applicable laws, regulations, and legal obligations, and to protect the rights and safety of NovaPulseMedia, our clients, and the public.' },
    ],
  },
  {
    id: 'information-sharing',
    title: '3. Information Sharing & Disclosure',
    content: [
      { heading: 'We Do Not Sell Your Data', text: 'NovaPulseMedia does not sell, trade, rent, or otherwise transfer your personal information to third parties for their marketing purposes. Your privacy is not a product.' },
      { heading: 'Trusted Service Providers', text: 'We may share your data with carefully selected third-party service providers who assist us in operating our website and delivering services — such as email platforms, analytics tools, and hosting providers. These parties are bound by confidentiality agreements.' },
      { heading: 'Legal Requirements', text: 'We may disclose your information when required to do so by law, in response to valid legal process, to protect our rights or property, or to protect the safety of our users or the public.' },
      { heading: 'Business Transfers', text: 'In the event of a merger, acquisition, or sale of all or a portion of NovaPulseMedia\'s assets, your personal information may be transferred as part of that transaction, subject to the same privacy protections.' },
    ],
  },
  {
    id: 'data-security',
    title: '4. Data Security',
    content: [
      { heading: 'Security Measures', text: 'We implement industry-standard security measures including SSL encryption, secure servers, access controls, and regular security audits to protect your personal information from unauthorised access, alteration, or disclosure.' },
      { heading: 'Limitations', text: 'While we take all reasonable precautions to protect your data, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security but commit to promptly addressing any security incidents.' },
      { heading: 'Data Retention', text: 'We retain your personal information only as long as necessary to fulfil the purposes outlined in this policy, comply with legal obligations, resolve disputes, and enforce our agreements. When data is no longer needed, it is securely deleted.' },
    ],
  },
  {
    id: 'your-rights',
    title: '5. Your Rights & Choices',
    content: [
      { heading: 'Access & Correction', text: 'You have the right to request access to the personal information we hold about you and to request correction of any inaccurate or incomplete data.' },
      { heading: 'Deletion', text: 'You may request deletion of your personal information at any time. We will comply with such requests unless we are required to retain the data for legal or legitimate business purposes.' },
      { heading: 'Opt-Out', text: 'You can opt out of receiving marketing communications from us at any time by clicking the unsubscribe link in any email, or by contacting us at info@novapulsemedia.com.pk. You will continue to receive essential service-related communications.' },
      { heading: 'Cookies Control', text: 'You can control or disable cookies through your browser settings. Note that disabling certain cookies may affect the functionality of our website.' },
    ],
  },
  {
    id: 'third-party-links',
    title: '6. Third-Party Links',
    content: [
      { heading: 'External Websites', text: 'Our website may contain links to third-party websites including our social media profiles (Facebook, Instagram, LinkedIn, YouTube, TikTok) and partner websites. These sites have their own privacy policies, and we are not responsible for their content or practices.' },
      { heading: 'Social Media', text: 'When you interact with our social media pages or use social sharing buttons on our site, your actions are governed by the privacy policies of those respective platforms.' },
    ],
  },
  {
    id: 'cookies-policy',
    title: '7. Cookies Policy',
    content: [
      { heading: 'Essential Cookies', text: 'These cookies are necessary for the website to function and cannot be switched off. They are set in response to actions you take such as setting privacy preferences or filling in forms.' },
      { heading: 'Analytics Cookies', text: 'We use Google Analytics and similar tools to understand how visitors interact with our website. These cookies help us improve our content and user experience. The data collected is aggregated and anonymous.' },
      { heading: 'Marketing Cookies', text: 'These cookies may be set through our site by our advertising partners to build a profile of your interests and show relevant ads. You can opt out of these through your browser settings or industry opt-out tools.' },
    ],
  },
  {
    id: 'children',
    title: '8. Children\'s Privacy',
    content: [
      { heading: 'Age Restriction', text: 'Our website and services are not directed to individuals under the age of 18. We do not knowingly collect personal information from minors. If you believe we have inadvertently collected information from a minor, please contact us immediately and we will delete it promptly.' },
    ],
  },
  {
    id: 'changes',
    title: '9. Changes to This Policy',
    content: [
      { heading: 'Policy Updates', text: 'NovaPulseMedia may update this Privacy Policy periodically to reflect changes in our practices, services, or legal requirements. We will notify you of significant changes by updating the "Last Updated" date at the top of this page. We encourage you to review this policy regularly.' },
      { heading: 'Continued Use', text: 'Your continued use of our website after any changes to this Privacy Policy constitutes your acceptance of the updated terms.' },
    ],
  },
  {
    id: 'contact',
    title: '10. Contact Us About Privacy',
    content: [
      { heading: 'Privacy Inquiries', text: 'If you have any questions, concerns, or requests regarding this Privacy Policy or how we handle your personal data, please do not hesitate to contact us. We are committed to addressing your concerns promptly and transparently.' },
    ],
  },
]

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy — NovaPulseMedia</title>
        <meta name="description" content="Read NovaPulseMedia's Privacy Policy to understand how we collect, use, and protect your personal information. Your privacy matters to us." />
        <link rel="canonical" href="https://novapulsemedia.com.pk/privacy-policy" />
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
              <FaShieldAlt size={24} className="text-white" />
            </div>
            <SectionBadge>Legal</SectionBadge>
            <h1 className="font-heading font-bold text-4xl lg:text-5xl text-white mb-4 leading-tight">
              Privacy <span className="gradient-text">Policy</span>
            </h1>
            <p className="text-gray-400 font-body text-base leading-relaxed max-w-2xl mx-auto">
              At NovaPulseMedia, your privacy is important to us. This policy explains how we collect, use, and protect your personal information when you use our website and services.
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

          {/* Table of Contents — sticky sidebar */}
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
          <div className="lg:col-span-3 space-y-8">
            {/* Intro notice */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.4 }}
              className="glass-card p-6 border-brand-green/20">
              <p className="text-gray-300 font-body text-sm leading-relaxed">
                This Privacy Policy applies to the website <span className="text-brand-green font-semibold">novapulsemedia.com.pk</span> and all services provided by <span className="text-white font-semibold">NovaPulseMedia</span> ("we," "us," or "our"). By using our website, you agree to the collection and use of information in accordance with this policy. If you do not agree, please do not use our website.
              </p>
            </motion.div>

            {/* Sections */}
            {sections.map((section, i) => (
              <motion.div key={section.id} id={section.id}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.05 }}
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

                {/* Contact section special block */}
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
                      <span className="text-brand-green shrink-0">🌐</span>
                      <span>novapulsemedia.com.pk</span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}

            {/* CTA */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.4 }}
              className="glass-card p-7 border-brand-green/20 text-center">
              <h3 className="font-heading font-bold text-white text-lg mb-2">Have Questions?</h3>
              <p className="text-gray-400 font-body text-sm mb-5">If you have any questions about this Privacy Policy, feel free to reach out to us.</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/contact"
                  className="inline-flex items-center gap-2 gradient-bg text-white font-heading font-semibold px-7 py-3 rounded-full hover:shadow-brand hover:scale-105 transition-all text-sm">
                  Contact Us <FaArrowRight />
                </Link>
                <Link to="/terms"
                  className="inline-flex items-center gap-2 border border-brand-green/40 text-brand-green font-heading font-semibold px-6 py-3 rounded-full hover:bg-brand-green/10 transition-all text-sm">
                  Terms & Conditions
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}