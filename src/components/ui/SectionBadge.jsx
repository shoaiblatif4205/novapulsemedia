export default function SectionBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-heading font-semibold tracking-widest uppercase text-brand-green border border-brand-green/30 bg-brand-green/10 mb-4">
      <span className="w-1.5 h-1.5 rounded-full bg-brand-green animate-pulse"></span>
      {children}
    </span>
  )
}
