import { Helmet } from 'react-helmet-async'
import Hero from '../components/sections/Hero'
import ClientsMarquee from '../components/sections/ClientsMarquee'
import Stats from '../components/sections/Stats'
import ServicesOverview from '../components/sections/ServicesOverview'
import WhyUs from '../components/sections/WhyUs'
import Process from '../components/sections/Process'
import PortfolioPreview from '../components/sections/PortfolioPreview'
import Testimonials from '../components/sections/Testimonials'
import TeamPreview from '../components/sections/TeamPreview'
import BlogPreview from '../components/sections/BlogPreview'
import FAQ from '../components/sections/FAQ'
import FinalCTA from '../components/sections/FinalCTA'
import { organizationSchema } from '../utils/seo'

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "NovaPulseMedia",
  "url": "https://novapulsemedia.com.pk",
  "potentialAction": {
    "@type": "SearchAction",
    "target": "https://novapulsemedia.com.pk/blog?q={search_term_string}",
    "query-input": "required name=search_term_string"
  }
}

export default function Home() {
  return (
    <>
      <Helmet>
        <title>NovaPulseMedia — AI Digital Marketing Agency | SEO, Web Development & More</title>
        <meta name="description" content="NovaPulseMedia is an AI-powered digital marketing agency offering SEO, social media marketing, Google Ads, web development, content writing, and brand design. Serving businesses worldwide." />
        <meta name="keywords" content="digital marketing agency, SEO services, social media marketing, Google Ads, web development, AI marketing, content writing, brand design, PPC agency" />
        <link rel="canonical" href="https://novapulsemedia.com.pk/" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="NovaPulseMedia — Pulse of the Digital Future" />
        <meta property="og:description" content="AI-powered digital marketing agency helping businesses worldwide grow through innovative strategies, SEO, web development, and AI-driven marketing." />
        <meta property="og:url" content="https://novapulsemedia.com.pk/" />
        <meta property="og:image" content="https://novapulsemedia.com.pk/assets/og-image.jpg" />
        <meta property="og:site_name" content="NovaPulseMedia" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="NovaPulseMedia — AI Digital Marketing Agency" />
        <meta name="twitter:description" content="AI-powered digital marketing agency. SEO, Social Media, Web Development, PPC & more." />
        <meta name="twitter:image" content="https://novapulsemedia.com.pk/assets/og-image.jpg" />

        {/* Schema */}
        <script type="application/ld+json">{JSON.stringify(organizationSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(websiteSchema)}</script>
      </Helmet>

      <Hero />
      <ClientsMarquee />
      <Stats />
      <ServicesOverview />
      <WhyUs />
      <Process />
      <PortfolioPreview />
      <Testimonials />
      <TeamPreview />
      <BlogPreview />
      <FAQ />
      <FinalCTA />
    </>
  )
}
