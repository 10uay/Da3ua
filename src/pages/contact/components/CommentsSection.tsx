import Carousel from '@/components/base/carousel/Carousel'
import TinyTitle from '@/components/base/TinyTitle'
import type { EmblaOptionsType } from 'embla-carousel'
import { useTranslation } from 'react-i18next'

export default function CommentsSection() {
  const { t } = useTranslation()

  const OPTIONS: EmblaOptionsType = { align: 'start', loop: true }
  const COMMENTS = [
    {
      comment: "The creativity and professionalism shown by Rovex exceeded our expectations. Their design transformed our brand and the results speak for themselves.",
      username: "Louay Deeb",
      position: "Founder & CEO"
    },
    {
      comment: "Rovex made issuing digital certificates effortless. The platform is fast, intuitive, and our clients love the verification feature.",
      username: "Sarah Johnson",
      position: "Event Manager"
    },
    {
      comment: "Excellent experience! The team was responsive, helpful, and delivered exactly what we needed for our e-certificates.",
      username: "Michael Lee",
      position: "Training Director"
    }, {
      comment: "الإبداع والاحترافية التي أظهرتها شركة Rovex فاقت توقعاتنا. تصميمهم حوّل هويتنا بالكامل والنتائج كانت مذهلة.",
      username: "عبدالله",
      position: "المالك"
    },
    {
      comment: "جعلت Rovex عملية إصدار الشهادات الإلكترونية سهلة وسريعة. المنصة بسيطة الاستخدام والعملاء أحبوا ميزة التحقق الفوري.",
      username: "سارة جونسون",
      position: "مديرة الفعاليات"
    },
    {
      comment: "تجربة رائعة! الفريق متعاون وسريع الاستجابة، وتم تنفيذ كل ما طلبناه بدقة عالية.",
      username: "مايكل لي",
      position: "مدير التدريب"
    }
  ]

  return (
    <div className='bg-secondary-background w-full h-full bg-[url("/images/our-testimonial-bg.png")] bg-cover bg-center
                    sm:rounded-global-value py-22 px-10 flex flex-col gap-14 items-center justify-center z-50'>

      <div className='flex flex-col gap-2 items-center md:items-start justify-center'>
        <TinyTitle text="testimonials" />
        <h2 className='text-5xl capitalize font-semibold md:text-start text-center'>{t('contact_us.hear_from_our')} <span className='dark:text-main-color text-secondary-color'> {t('contact_us.happy_clients')}</span></h2>
      </div>

      <div>
        <Carousel comments={COMMENTS} options={OPTIONS} />
      </div>
    </div>
  )
}
