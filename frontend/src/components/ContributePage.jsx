import SectionCard from './SectionCard'
import { Link } from 'react-router-dom'

const ContributePage = () => {
  return (
    <div className="flex flex-col gap-6">
    
    <SectionCard title="Contribute to OpenLife" eyebrow="Community">
      <p className="text-sm text-slate-200/85">
        This project stays alive through your ideas, code, docs, and rituals. Whether you&apos;re fixing a typo or shipping a new
        routine template, every commit helps people reclaim time.
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        {[
          'Fork & clone the repo, run npm install, npm run dev.',
          'Pick an issue labeled “good first issue” or propose an improvement.',
          'Add or update a routine template (focus, health, admin) in docs.',
          'Open a PR with a short demo gif or screenshots.',
        ].map((step, idx) => (
          <div
            key={step}
            className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-200/85 transition-transform duration-400 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
          >
            <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-emerald-300 to-indigo-400 text-xs font-bold text-slate-900 shadow-[0_8px_20px_rgba(105,255,226,0.35)]">
              {idx + 1}
            </span>
            <span>{step}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <a
          className="rounded-xl border border-white/15 bg-gradient-to-r from-emerald-300 to-indigo-400 px-4 py-2 text-sm font-semibold text-slate-900 shadow-[0_12px_30px_rgba(105,255,226,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(105,255,226,0.45)]"
          href="https://github.com/"
        >
          View repository
        </a>
        <Link
          className="rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-emerald-200/70 hover:shadow-[0_12px_30px_rgba(105,255,226,0.18)]"
          to="/"
        >
          Back to home
        </Link>
      </div>
    </SectionCard>

    <SectionCard title="What to build next" eyebrow="Open roadmap">
      <div className="grid gap-3 md:grid-cols-2">
        {[
          { title: 'Time-blocking presets', body: 'Reusable daily templates with smart defaults for focus, admin, and recovery.' },
          { title: 'Energy scoring', body: 'Track how you feel before and after tasks; surface trends per time of day.' },
          { title: 'Community routines', body: 'Shared rituals for contributors—coffee chats, review hours, maker days.' },
          { title: 'Mobile quick capture', body: 'Capture interruptions and tasks in seconds; auto-slot into the next block.' },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-transform duration-400 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.35)]"
          >
            <p className="text-base font-semibold text-slate-50">{item.title}</p>
            <p className="text-sm text-slate-200/80">{item.body}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  </div>
  )
}

export default ContributePage