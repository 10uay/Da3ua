import { CircleArrowOutUpRight } from 'lucide-react';
import './ValuesSection.css'
import CircularText from '@/components/bits/TextAnimations/CircularText/CircularText';
import { useNavigate } from 'react-router-dom';
import TinyTitle from '@/components/base/TinyTitle';
import ListedItems from '@/components/base/ListedItems';
import { useTranslation } from 'react-i18next';

export default function ValuesSection() {
  const { t } = useTranslation()

  // const arrayBuffer: string[] = ["Creativity and Innovation", "Client-Centricity", "Integrity and Transparency", "Excellence and Quality"]
  const arrayBuffer: string[] = [
    t("about.values.list.creativity"),
    t("about.values.list.clientCentricity"),
    t("about.values.list.integrity"),
    t("about.values.list.excellence")
  ]

  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/contact-us");
  }

  return (
    <div className="flex md:flex-row flex-col items-center justify-start gap-14 overflow-hidden ">
      {/* IMAGE */}
      <div className="bright-line !rounded-global-value overflow-hidden grow ">
        <div className="the-border">
          <img loading='lazy' src="/images/about-img.jpg" alt="about img" className='w-full bg-cover' />
        </div>
      </div>

      {/* DESCRIPTION */}
      <div className="flex flex-col md:gap-6 gap-2.5 shrink">
        <TinyTitle text="about_us" />

        <h1 className="md:text-6xl text-2xl font-semibold">{t('about.values.title')}{" "}
          <span className="dark:text-main-color text-secondary-color">{t('about.values.highlight')}</span>
        </h1>

        <p className="dark:text-gray-400">{t('about.values.description')}</p>

        {/*  */}
        <div className="flex flex-col md:flex-row md:items-center items-start justify-between gap-5">
          <ListedItems items={arrayBuffer} />

          <div className='relative'>
            <CircularText
              text="Contact Now * Contact Now * Contact Now * "
              onHover="goBonkers"
              spinDuration={14}
              className="dark:!bg-main-color !bg-secondary-color"
            />
            <CircleArrowOutUpRight size={24}
              onClick={handleClick}
              className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer
                        bg-black dark:text-main-color text-secondary-color w-13 h-13 p-3 rounded-4xl overflow-visible' />
          </div>

        </div>
      </div>
    </div>
  )
}
