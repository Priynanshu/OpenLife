import { Routes, Route } from 'react-router-dom'
import ProductivitySection from './components/ProductivitySection'
import ContributePage from './components/ContributePage'
import TimeAuditSection from './components/TimeAuditSection'
import Home from './pages/Home'
import Navbar from './components/Navbar'

function App() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute -left-48 -top-32 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,#2a7fff,rgba(42,127,255,0))] blur-[110px] opacity-70 animate-[float_14s_ease-in-out_infinite]" />
      <div className="pointer-events-none absolute -bottom-56 -right-28 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,#63f5c0,rgba(99,245,192,0))] blur-[130px] opacity-70 animate-[float_16s_ease-in-out_infinite_reverse]" />

      <div className="relative mx-auto flex w-full max-w-screen-2xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-10">
        <main className="relative z-10 flex flex-col gap-8"> 
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contribute" element={<ContributePage />} />
            <Route path="/productive" element={<ProductivitySection />} />
            <Route path="/timeaudit" element={<TimeAuditSection />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
