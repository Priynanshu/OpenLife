
const SectionCard = ({ title, eyebrow, children, actions, className = '', ...rest }) => {
    return (
        <section
            className={`rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl ${className}`}
            {...rest}
        >
            <div className="flex flex-col py-4 gap-4">
                {eyebrow ? (
                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
                        <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(105,255,226,0.8)]" />
                        {eyebrow}
                    </div>
                ) : null}
                <div className="flex flex-col gap-3">
                    <h2 className="text-2xl font-bold text-slate-50 sm:text-3xl">{title}</h2>
                    <div className="text-sm flex flex-col gap-5 leading-relaxed text-slate-200/85 sm:text-base">{children}</div>
                </div>
                {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
            </div>
        </section>
    )
}

export default SectionCard