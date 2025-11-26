import ListedItems from "@/components/base/ListedItems";
import { SaudiRiyal } from "lucide-react";
import MainPricingButton from "@/components/base/MainPricingButton";
import { useTranslation } from "react-i18next";

interface IPricingCard {
  price: number
  people: number
  // path: string;
  arrayBuffer: string[]
  planLevel: string
  // buttonText: string
  popular?: boolean
}

export default function PricingCard({ price, people, arrayBuffer, planLevel, popular }: IPricingCard) {
  const { t } = useTranslation()

  return (
    <div className={`p-10 bg-secondary-background rounded-4xl flex flex-col justify-center items-start gap-9
                    shadow-xl transition-all hover:-translate-y-2 duration-200 w-full max-w-[400px] min-w-[320px]
                    ${popular ? "border-2 dark:border-main-color border-secondary-color" : ""}`}>
      {/* PLAN LEVEL */}
      <div className={
        `text-lg font-semibold py-1.5 px-4 rounded-xl capitalize
                      ${popular ? "dark:bg-main-color bg-secondary-color text-gray-900" : "bg-background text-primary"}
                      `}>
        {t(`price.${planLevel}`)}
      </div>

      <div className="flex justify-start items-end gap-3">
        <h2 className="flex justify-start items-center gap-1 text-5xl font-semibold">
          <SaudiRiyal size={40} />  {price}
        </h2>
        {/* <span>{t('price.per_year')}</span> */}
      </div>

      <hr className="my-1 w-full h-0.5 bg-gray-500" />

      <ListedItems items={arrayBuffer} />

      <div className="w-full mx-auto">
        <MainPricingButton price={price} people={people} />
      </div>

    </div>
  )
}
