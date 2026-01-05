import SectionCard from './SectionCard'

const TimeAuditSection = () => {
  return (
    <>
    
    <SectionCard id="time-audit" title="Where does your time go?" eyebrow="Audit + reclaim">
      
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_26px_70px_rgba(0,0,0,0.45)]">
        <h3 className="text-lg font-semibold text-slate-50">Daily time map</h3>
        <p className="text-sm text-slate-200/80">Track focus, admin, community, and recovery blocks with live charts.</p>
        <div className="mt-3 grid gap-2">
          {[
            { label: 'Focus / deep work', percent: 42, color: 'from-emerald-300 to-indigo-400' },
            { label: 'Collaboration', percent: 26, color: 'from-sky-300 to-emerald-300' },
            { label: 'Life admin', percent: 18, color: 'from-amber-200 to-orange-300' },
            { label: 'Recovery', percent: 14, color: 'from-violet-300 to-blue-400' },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-3">
              <span className="w-28 text-sm text-slate-200/80">{row.label}</span>
              <div className="relative h-2 flex-1 rounded-full bg-white/10">
                <div
                  className={`absolute inset-y-0 left-0 rounded-full bg-gradient-to-r ${row.color} animate-[pulseGlow_6s_ease-in-out_infinite]`}
                  style={{ width: `${row.percent}%` }}
                />
              </div>
              <span className="text-xs font-semibold text-slate-100">{row.percent}%</span>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-transform duration-500 hover:-translate-y-2 hover:shadow-[0_26px_70px_rgba(0,0,0,0.45)]">
        <h3 className="text-lg font-semibold text-slate-50">Playbook to reclaim minutes</h3>
        <div className="grid gap-2 text-sm text-slate-200/85">
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="font-semibold text-slate-50">90-second resets</p>
            <p>Short resets per hour keep energy stable and protect deep-work streaks.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="font-semibold text-slate-50">Context capsules</p>
            <p>Save tiny context notes at handoff—fewer minutes lost reloading your brain.</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-3">
            <p className="font-semibold text-slate-50">Community nudges</p>
            <p>Open prompts keep contributors aligned on what actually matters today.</p>
          </div>
        </div>
      </div>
    </div>
  </SectionCard>
  </>
  )
}

export default TimeAuditSection