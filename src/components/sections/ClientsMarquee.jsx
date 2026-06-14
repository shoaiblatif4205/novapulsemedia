const clients = [
  'TechVista','GreenLeaf','UrbanEdge','FoodFusion','ProFit Gym','LegalEase',
  'StyleHaven','EduSphere','BuildRight','MedCare','LuxeHotel','AutoZone',
  'BeautyBliss','FinTech Labs','HomeTech','PetCare Co','SwiftMove','UrbanThreads',
]

export default function ClientsMarquee() {
  const doubled = [...clients, ...clients]
  return (
    <section className="py-10 border-y border-brand-green/10 bg-brand-navyMid overflow-hidden">
      <p className="text-center text-xs font-heading tracking-widest uppercase text-gray-500 mb-6">Trusted by growing businesses worldwide</p>
      <div className="marquee-container">
        <div className="marquee-track">
          {doubled.map((c, i) => (
            <div key={i} className="flex items-center gap-3 mx-8 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-green/50" />
              <span className="font-heading font-semibold text-gray-400 text-sm hover:text-brand-green transition-colors whitespace-nowrap">{c}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
