import { useUserStore } from "@/zustand/userStore";
import { SaudiRiyal } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Balance() {
  const currentUser = useUserStore((state) => state.currentUser);
  const { t } = useTranslation()

  return (
    <>
      {currentUser && <div className="flex gap-3 justify-center items-center w-fit mx-auto sm:rounded-global-value bg-secondary-background p-4 shadow-xl">
        {t("price.balance.message")}
        <span className="text-4xl flex gap-0 justify-center items-center dark:text-main-color text-secondary-color">{currentUser.balance} <SaudiRiyal size={25} /></span>
      </div>}
    </>
  )
}
