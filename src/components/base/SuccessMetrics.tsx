import CircularText from "@/components/bits/TextAnimations/CircularText/CircularText";
import { CircleArrowOutUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";


export default function SuccessMetrics() {
  const { t } = useTranslation()
  const navigate = useNavigate();
  const lang = localStorage.getItem('lang')
  const handleClick = () => {
    navigate("/contact-us");
  }

  return (
    <div className="sm:px-2">
      <div className="dark:bg-main-color bg-secondary-color sm:rounded-global-value text-black
                      flex md:flex-row flex-col gap-14 items-center justify-center
                      md:py-22 py-10 md:px-10 px-6 md:text-start text-center">

        <div className="flex flex-col gap-10 md:items-start items-center justify-center font-semibold">
          <p className="md:text-xl text-[#161616] leading-8 max-w-[1000px]">
            {t('success_metrics.description')}
          </p>

          <div className="flex md:flex-row flex-col md:gap-10 gap-5 justify-start items-center md:ps-5">
            <div className={`${lang === 'ar' ? "md:border-l-[1px] md:pl-10" : "md:border-r-[1px] md:pr-10"} flex flex-col gap-1 md:items-start items-center justify-start border-gray-500`}>
              <span className="text-2xl">1500+</span>
              <span className="capitalize">{t('success_metrics.certificates_issued')}</span>
            </div>

            <div className={`${lang === 'ar' ? "md:border-l-[1px] md:pl-10" : "md:border-r-[1px] md:pr-10"} flex flex-col gap-1 md:items-start items-center justify-start border-gray-500`}>
              <span className="text-2xl">10+</span>
              <span className="capitalize">{t('success_metrics.industries_served')}</span>
            </div>

            <div className="flex flex-col gap-1 md:items-start items-center justify-start">
              <span className="text-2xl">98%</span>
              <span className="capitalize">{t('success_metrics.client_satisfaction')}</span>
            </div>
          </div>
        </div>

        <div className='relative max-sm:overflow-hidden'>
          <CircularText
            text="Contact Now * Contact Now * Contact Now * "
            onHover="goBonkers"
            spinDuration={14}
            className="w-[200px] h-[200px] dark:!bg-black !bg-black text-white"
          />
          <CircleArrowOutUpRight size={24}
            onClick={handleClick}
            className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer
                        dark:bg-main-color bg-secondary-color dark:text-black text-black w-13 h-13 p-3 rounded-4xl overflow-visible'
          />
        </div>
      </div >
    </div >
  )
}
