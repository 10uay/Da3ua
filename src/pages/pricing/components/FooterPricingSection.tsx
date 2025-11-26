import { BanknoteX, QrCode } from "lucide-react";
import { useTranslation } from "react-i18next";



export default function FooterPricingSection() {
  const { t } = useTranslation()

  return (
    <div className='flex flex-wrap flex-col md:flex-row gap-5 justify-center items-center '>
      {/* <div className="flex gap-2 justify-center items-center">
        <X className="dark:text-main-color text-secondary-color" />
        No any hidden fees pay
      </div> */}

      <div className="flex gap-2 justify-center items-center">
        <QrCode className="dark:text-main-color text-secondary-color" />
        <span className="dark:text-main-color text-secondary-color">{t('price.Authentication QR')}</span>
      </div>

      <div className="flex gap-2 justify-center items-center">
        <BanknoteX className="dark:text-main-color text-secondary-color" />
        {t('price.No any hidden fees pay')}
      </div>
    </div>
  )
}
