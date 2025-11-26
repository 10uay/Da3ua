import MainButton from "@/components/base/MainButton";
import { useTranslation } from "react-i18next";




export default function NotFound() {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col gap-14 sm:max-w-[600px] max-w-[220px]">
      <div>
        <img src="/images/404.png" alt="404" className="w-60 drop-shadow-2xl drop-shadow-gray-300 dark:drop-shadow-none" />
        <h2 className="mt-5 capitalize text-center">{t("common.page-not-found")}</h2>
      </div>

      <MainButton path='/' text="go-back-to-home" />
    </div>
  )
}
