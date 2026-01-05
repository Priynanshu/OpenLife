import { Link } from 'react-router-dom'

const Navbar = () => {
  const linkBase =
    'rounded-xl px-3 py-2 text-xs font-semibold transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-emerald-200'
  return (
    <header className="sticky top-4 z-20 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
      <div className="flex items-center gap-2 text-sm font-semibold tracking-[0.12em] uppercase">
        <span className="inline-block h-3 w-3 rounded-full bg-gradient-to-br from-emerald-300 to-indigo-400 shadow-[0_0_14px_rgba(104,150,255,0.9)]" />
        <span>OpenLife</span>
      </div>

      <nav className="hidden items-center gap-4 text-slate-200/80 md:flex">
        <Link className={`${linkBase}`} to="/">
          Home
        </Link>
        <Link className={`${linkBase}`} to="/contribute">
          Contribute
        </Link>
        <Link className={linkBase} to="/productive" >
          Productivity
        </Link>
        <Link className={linkBase} to="/timeaudit" >
          Time audit
        </Link>
      </nav>

      <div className="flex items-center gap-2 text-sm font-semibold">
        <Link
          className="rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-slate-100 transition hover:-translate-y-0.5 hover:border-emerald-200/70 hover:shadow-[0_12px_30px_rgba(105,255,226,0.18)]"
          to="/contribute"
        >
          How to contribute
        </Link>
        <a
          className="rounded-xl border border-white/15 bg-gradient-to-r from-emerald-300 to-indigo-400 px-4 py-2 text-sm font-semibold text-slate-900 shadow-[0_12px_30px_rgba(105,255,226,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(105,255,226,0.45)]"
          href="#start"
        >
          Start tracking
        </a>
      </div>
    </header>
  )
}

export default Navbar