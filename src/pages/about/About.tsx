import Breadcrumbs from '@/components/base/Breadcrumbs'
import ValuesSection from './components/ValuesSection'
import SuccessMetrics from '@/components/base/SuccessMetrics'
import ParallaxText from '@/components/base/ParallaxText'
import ToolboxSection from '../pricing/components/ToolboxSection'

export default function About() {
  return (
    <div className='flex flex-col md:gap-24 gap-14 overflow-hidden sm:px-2'>
      <Breadcrumbs title={["about_our", "journey"]} path={["home", "about_us"]} />

      <ValuesSection />

      <ParallaxText text1="about Dawoh * " text2="Alresime Company " />

      <SuccessMetrics />

      <ToolboxSection />
    </div>
  )
}
