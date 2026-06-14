export const defaultMeta = {
  title: 'NovaPulseMedia — Pulse of the Digital Future',
  description: 'NovaPulseMedia is an AI-powered digital marketing agency offering SEO, social media marketing, web development, PPC, content writing, and video editing services.',
  url: 'https://novapulsemedia.com.pk',
  image: 'https://novapulsemedia.com.pk/assets/og-image.jpg',
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "name": "NovaPulseMedia",
  "url": "https://novapulsemedia.com.pk",
  "logo": "https://novapulsemedia.com.pk/assets/logo.png",
  "description": "AI-powered digital marketing agency offering SEO, social media, web development, and more.",
  "email": "info@novapulsemedia.com.pk",
  "telephone": ["+923319102000", "+923226807500"],
  "foundingDate": "2025",
  "founder": { "@type": "Person", "name": "Shoaib Latif" },
  "sameAs": [
    "https://web.facebook.com/novapulsemediainfo",
    "https://www.instagram.com/novapulse_media/",
    "https://www.tiktok.com/@novapulse.media",
    "https://www.youtube.com/@NovaPulseMedia",
    "https://www.linkedin.com/company/novapulsemedia/"
  ]
}

export const buildFAQSchema = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqs.map(f => ({
    "@type": "Question",
    "name": f.question,
    "acceptedAnswer": { "@type": "Answer", "text": f.answer }
  }))
})

export const buildBreadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((item, i) => ({
    "@type": "ListItem",
    "position": i + 1,
    "name": item.name,
    "item": item.url
  }))
})
