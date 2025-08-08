import Carousel from '@/components/base/carousel/Carousel'
import TinyTitle from '@/components/base/TinyTitle'
import type { EmblaOptionsType } from 'embla-carousel'

export default function CommentsSection() {
  const OPTIONS: EmblaOptionsType = { align: 'start', loop: true }
  const COMMENTS = [
    {
      comment: "The creativity professionalism shown by Rovex exceeded our expectations Their design transformed brand and the results speak for themselves.",
      username: "louay deeb",
      position: "owner"
    }, {
      comment: "The creativity professionalism shown by Rovex exceeded our expectations Their design transformed brand and the results speak for themselves.",
      username: "louay deeb",
      position: "owner"
    }, {
      comment: "The creativity professionalism shown by Rovex exceeded our expectations Their design transformed brand and the results speak for themselves.",
      username: "louay deeb",
      position: "owner"
    }, {
      comment: "The creativity professionalism shown by Rovex exceeded our expectations Their design transformed brand and the results speak for themselves.",
      username: "louay deeb",
      position: "owner"
    }, {
      comment: "The creativity professionalism shown by Rovex exceeded our expectations Their design transformed brand and the results speak for themselves.",
      username: "louay deeb",
      position: "owner"
    }, {
      comment: "The creativity professionalism shown by Rovex exceeded our expectations Their design transformed brand and the results speak for themselves.",
      username: "louay deeb",
      position: "owner"
    }
  ]

  return (
    <div className='bg-secondary-background w-full h-full bg-[url("/images/our-testimonial-bg.png")] bg-cover bg-center
                    sm:rounded-global-value py-22 px-10 flex flex-col gap-14 items-center justify-center z-50'>

      <div className='flex flex-col gap-2 items-center md:items-start justify-center'>
        <TinyTitle text="testimonials" />
        <h2 className='text-5xl capitalize font-semibold md:text-start text-center'>Hear from our <span className='dark:text-main-color text-secondary-color'> happy clients</span></h2>
      </div>

      <div>
        <Carousel comments={COMMENTS} options={OPTIONS} />
      </div>
    </div>
  )
}
