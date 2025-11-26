import { useTranslation } from "react-i18next"

export default function NoResults() {
  const { t } = useTranslation()

  return (
    <div className="uppercase my-10 flex flex-col items-center justify-center gap-3 text-gray-500 transition duration-100">
      <img src="/images/no-results.png" alt="there is no certificate" className="w-40" />
      {t("common.no_results_found")}
    </div>
  )
}
