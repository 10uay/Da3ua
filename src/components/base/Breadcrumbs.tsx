import { useTranslation } from "react-i18next";

interface BreadcrumbsProps {
  title: string[];
  path?: string[];
}

export default function Breadcrumbs({ title, path = [] }: BreadcrumbsProps) {
  const { t } = useTranslation()

  const formattedTitle = title.map((item, index) => (
    <span
      className={index < title.length - 1 ? "" : "dark:text-main-color text-secondary-color"}
      key={index}
    >
      {t(`common.${item}`).includes(".") ? item : t(`common.${item}`)}
    </span>
  ));

  const formattedPath = path.map((item, index) => (
    <span key={index}>
      <span className="font-semibold text-[#A0A0A0]">
        {t(`common.${item}`).includes(".") ? item : t(`common.${item}`)}
      </span>
      {index < path.length - 1 && (
        <span className="mx-2 text-[#A0A0A0]">/</span>
      )}
    </span>
  ));

  return (
    <div className="w-full sm:rounded-global-value bg-secondary-background p-4 shadow-xl">
      <div className="container mx-auto flex flex-col items-center justify-center gap-3 py-10">
        {title && (
          <h1 className="lg:text-7xl md:text-5xl sm:text-4xl text-3xl font-bold flex items-center justify-center gap-5 ">
            {formattedTitle}
          </h1>
        )}

        {path.length > 0 && (
          <div className="flex items-center text-lg">
            {formattedPath}
          </div>
        )}
      </div>
    </div>
  )
}
