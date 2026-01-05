import { Link } from 'react-router-dom'

const HeroSection = () => {
    return (
        <section
            id="start"
            className="grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl lg:grid-cols-[1.4fr_1fr]"
            style={{ perspective: '1200px' }}
        >
            <div className="flex flex-col gap-4">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
                    <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(105,255,226,0.8)]" />
                    Open source · Daily life management
                </div>
                <h1>Sourav</h1>
                <h1 className="text-3xl font-bold leading-tight text-slate-50 sm:text-4xl lg:text-5xl">
                    Track every second. <br />
                    <span className="text-emerald-200 drop-shadow-[0_0_18px_rgba(155,249,223,0.6)]">Contribute</span> to build the toolkit.
                </h1>
                <p className="max-w-3xl text-base text-slate-200/80 sm:text-lg">
                    OpenLife helps you map where time goes, reclaim minutes, and share improvements. It&apos;s fully open source—jump in,
                    ship features, and guide daily routines that keep every second intentional.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                    <Link
                        className="rounded-xl border border-white/15 bg-gradient-to-r from-emerald-300 to-indigo-400 px-4 py-2 text-sm font-semibold text-slate-900 shadow-[0_12px_30px_rgba(105,255,226,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(105,255,226,0.45)]"
                        to="/contribute"
                    >
                        How to contribute
                    </Link>
                    <Link
                        className="rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-emerald-200/70 hover:shadow-[0_12px_30px_rgba(105,255,226,0.18)]"
                       to="/timeaudit"
                    >
                        See time audit
                    </Link>
                </div>
                <div className="grid grid-cols-2 items-center gap-3 rounded-2xl border border-dashed border-white/15 bg-white/5 p-4 sm:grid-cols-3 lg:grid-cols-5">
                    <div className="flex flex-col gap-1">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300/80">Contributors</span>
                        <span className="text-xl font-bold">3.2k+</span>
                    </div>
                    <span className="hidden h-full w-px bg-gradient-to-b from-transparent via-white/25 to-transparent lg:block" />
                    <div className="flex flex-col gap-1">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300/80">Daily check-ins</span>
                        <span className="text-xl font-bold">12,400</span>
                    </div>
                    <span className="hidden h-full w-px bg-gradient-to-b from-transparent via-white/25 to-transparent lg:block" />
                    <div className="flex flex-col gap-1">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300/80">Time saved</span>
                        <span className="text-xl font-bold">+18% avg</span>
                    </div>
                </div>
            </div>

            <div
                className="group flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.35)] transition-transform duration-500 hover:-translate-y-2 hover:rotate-[1deg] hover:shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
                style={{ transformStyle: 'preserve-3d' }}
            >
                <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-50">
                        <span className="h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(105,255,226,0.7)] animate-pulse" />
                        Live focus feed
                    </div>
                    <span className="rounded-lg border border-emerald-200/50 bg-white/10 px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-100">
                        Realtime
                    </span>
                </div>
                <p className="text-sm text-slate-200/80">See where your day flows. Share insights to improve everyone&apos;s rhythm.</p>
                <div className="flex flex-wrap gap-2">
                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100">Deep work</span>
                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100">Routines</span>
                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100">Health</span>
                </div>
                <div className="flex flex-col gap-3">
                    {[
                        { label: 'Design review', time: '09:30', type: 'Focus' },
                        { label: 'Community PR merge', time: '12:10', type: 'Collab' },
                        { label: 'Reset + stretch', time: '14:00', type: 'Energy' },
                    ].map((item) => (
                        <div
                            key={item.label}
                            className="grid grid-cols-[18px_1fr_auto] items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 transition-transform duration-300 group-hover:translate-z-[10px]"
                        >
                            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-emerald-300 to-indigo-400 shadow-[0_0_12px_rgba(105,255,226,0.8)]" />
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold text-slate-50">{item.label}</span>
                                <span className="text-[11px] uppercase tracking-[0.12em] text-slate-300/80">{item.type}</span>
                            </div>
                            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300/80">{item.time}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HeroSection