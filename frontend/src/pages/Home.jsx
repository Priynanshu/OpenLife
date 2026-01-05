import HeroSection from '../components/HeroSection'
import ProductivitySection from '../components/ProductivitySection'
import TimeAuditSection from '../components/TimeAuditSection'
import FeatureGrid from '../components/FeatureGrid'

const Home = () => {
  return (
    <div className="flex flex-col gap-8">
    <HeroSection />
    <ProductivitySection />
    <TimeAuditSection />
    <FeatureGrid />
  </div>
  )
}

export default Home