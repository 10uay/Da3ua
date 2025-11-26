import { Link } from "react-router-dom";
import SocialMedia from "./SocialMedia";
import { useTranslation } from "react-i18next";

interface LinkProp {
  title: string
  path: string
}

export default function Footer() {
  const { t } = useTranslation()
  const links: LinkProp[] = [
    {
      title: "help",
      path: "/contact-us"
    },
    {
      title: "term’s_&_condition",
      path: "/faq"
    },
    {
      title: "client",
      path: "/client"
    }, {
      title: "about_us",
      path: "/about-us"
    }
  ]

  return (
    <div className="dark:bg-main-color bg-secondary-color sm:rounded-global-value text-black
                    flex md:flex-row flex-col gap-14 items-center justify-between py-12 px-10 sm:mb-2 w-full">
      {/* L */}
      <div className="flex flex-col gap-5 md:items-start items-center justify-center shrink">
        <h2 className="text-4xl font-semibold">{t('common.dawoh')}</h2>
        <div>
          <SocialMedia />
        </div>
      </div>

      {/* R */}
      <div className="flex flex-col md:gap-3 gap-5 md:items-end justify-end items-center grow">
        <div className="flex flex-wrap gap-x-10 gap-y-5 items-start justify-center sm:justify-end">
          {links.map((item, index) => (
            <Link
              to={item.path}
              className="capitalize text-[#161616] hover:text-white transition-all text-lg font-semibold"
              key={index}
            >
              {t(`common.${item.title}`)}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2 md:items-end justify-end items-center text-center
                      text-gray-300 dark:text-gray-700">
          <span>{t('footer.resime')}</span>
          <span>{t('footer.rights')}</span>
        </div>
      </div>
    </div>
  )
}
