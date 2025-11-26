import CardSwap, { Card } from "@/components/bits/CardSwap/CardSwap";
import { useTranslation } from "react-i18next";

export default function HeroSection() {
  const { t } = useTranslation()

  return (
    <div className="mx-auto w-fit flex lg:flex-row flex-col justify-between items-center lg:gap-14 md:gap-[30rem] sm:gap-[20rem] gap-[20rem]
                      border rounded-3xl overflow-hidden shadow-2xl">
      <div className="flex-1 text-4xl px-7 py-5 lg:text-end text-center">
        {t('home.herosection_1')}
        <br />
        <span className="text-2xl text-gray-600">
          {t('home.herosection_2')}
        </span>
        <br />
        <span className="text-xl text-gray-600">
          {t('home.herosection_3')}
        </span>
      </div>

      <div dir="ltr" className="flex-1 h-[500px] lg:w-[400px] w-[200px] relative mx-auto">
        <CardSwap
          cardDistance={60}
          verticalDistance={70}
          delay={5000}
          pauseOnHover={false}
        >
          <Card >
            <img src="/images/cert-1.jpg" alt="certificate number one" />
          </Card>
          <Card>
            <img src="/images/cert-2.jpg" alt="certificate number two" />
          </Card>
          <Card>
            <img src="/images/cert-2.jpg" alt="certificate number three" />

          </Card>
        </CardSwap>
      </div>
    </div>
  )
}
