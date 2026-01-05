import SectionCard from './SectionCard'

const ProductivitySection = () => {
  return (
    <>
    
   <SectionCard id="productivity" title="Every minute matters" eyebrow="Daily life management">
    <ul className="grid gap-3 md:grid-cols-2">
      {[
        'Plan morning in 5 minutes: set focus, one health action, one admin task.',
        'Batch distractions: keep a 15-minute window every 2 hours for pings and triage.',
        'Use micro-retros: 3 bullet check at night—what worked, what dragged, what to drop.',
        'Share templates: routines, checklists, and dashboards stay open for contributors to remix.',
      ].map((item) => (
        <li
          key={item}
          className="rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-200/85 transition-transform duration-400 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
        >
          {item}
        </li>
      ))}
    </ul>
  </SectionCard>
  </>
  )
}

export default ProductivitySection