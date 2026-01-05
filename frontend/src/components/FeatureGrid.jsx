import React from 'react'

const FeatureGrid = () => {
  return (
    <section className="flex flex-col gap-4">
    <h2 className="text-2xl font-bold text-slate-50">Build together</h2>
    <div className="grid gap-4 md:grid-cols-3">
      {[
        { icon: '∞', title: 'Open by default', body: 'Transparent issues, public roadmaps, remixable routines.' },
        { icon: '✦', title: 'Glass security', body: 'Privacy-safe telemetry—see patterns without exposing people.' },
        { icon: '↺', title: 'Ship weekly', body: 'Small, weekly improvements to protect focus and energy.' },
      ].map((feature) => (
        <div
          key={feature.title}
          className="group flex flex-col gap-2 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_16px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-transform duration-500 hover:-translate-y-2 hover:rotate-[0.5deg] hover:shadow-[0_26px_70px_rgba(0,0,0,0.45)]"
        >
          <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/10 text-lg font-bold text-emerald-200 shadow-[0_10px_28px_rgba(0,0,0,0.35)]">
            {feature.icon}
          </div>
          <h3 className="text-lg font-semibold text-slate-50">{feature.title}</h3>
          <p className="text-sm text-slate-200/80">{feature.body}</p>
        </div>
      ))}
    </div>
  </section>
  )
}

export default FeatureGrid