import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTranslation } from "react-i18next";



interface SwitchStatusProps {
  setStatus: React.Dispatch<React.SetStateAction<string>>;
}

export default function SwitchStatus({ setStatus }: SwitchStatusProps) {
  const { t } = useTranslation()

  return (
    <>
      <Tabs
        defaultValue="paid"
        className="max-w-[300px] sm:max-w-full"
        onValueChange={(value: string) => setStatus(value)}
      >
        <TabsList className="mx-auto w-fit">
          <TabsTrigger value="paid" className="cursor-pointer">{t("common.paid")}</TabsTrigger>
          <TabsTrigger value="completed" className="cursor-pointer">{t("common.completed")}</TabsTrigger>
        </TabsList>
      </Tabs>
    </>
  )
}
