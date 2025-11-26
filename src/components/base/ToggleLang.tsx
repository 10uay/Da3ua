import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "../ui/button";


export default function ToggleLang() {
  const { i18n } = useTranslation();

  const handleToggleLang = () => {
    const newLang = i18n.language === 'ar' ? 'en' : 'ar';
    i18n.changeLanguage(newLang);
    localStorage.setItem('lang', newLang);
  }

  return (
      <Button
        size="icon"
        variant="ghost"
      onClick={handleToggleLang}
      className=" !cursor-pointer"
      >
        <Globe className="!w-5 !h-5"/>
      </Button>
  )
}
