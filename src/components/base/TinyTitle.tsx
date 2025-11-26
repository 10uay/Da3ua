import { Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

interface TinyTitleProps {
  text: string;
}

export default function TinyTitle({ text }: TinyTitleProps) {
  const { t } = useTranslation()

  return (
    <div className="flex gap-2 items-center justify-start">
      {/* ICON */}
      <Sparkles size={20} className='dark:text-main-color text-secondary-color' />
      {/* TITLE */}
      <span className="capitalize font-semibold">{t(`common.${text}`)}</span>
    </div>
  )
}
