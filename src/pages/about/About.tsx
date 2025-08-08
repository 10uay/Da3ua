import Breadcrumbs from '@/components/base/Breadcrumbs'
import ValuesSection from './components/ValuesSection'
import SuccessMetrics from '@/components/base/SuccessMetrics'
import Footer from '@/components/base/Footer'
import CommentsSection from './components/CommentsSection'
import ParallaxText from '@/components/base/ParallaxText'

export default function About() {
  return (
    <div className='flex flex-col md:gap-24 gap-14 overflow-hidden sm:px-2'>
      <Breadcrumbs title={["about our", "journey"]} path={["home", "about us"]} />

      <ValuesSection />

      <SuccessMetrics />

      <ParallaxText />

      <CommentsSection />

      <Footer />
    </div>
  )
}
