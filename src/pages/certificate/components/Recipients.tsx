import RecipientsAutoTable from "@/components/originui/comp-484-auto";
import type { Certificate } from "../types/certificate.type";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RecipientsManualTable from "@/components/originui/comp-484-manual";
import { useTranslation } from "react-i18next";
import type { Recipient } from "../types/recipient.type";


type RecipientsProps = {
  certificate: Certificate;
  // recipients: Recipient[];
  setRecipients: React.Dispatch<React.SetStateAction<Recipient[]>>;
  setSingleRecipient: React.Dispatch<React.SetStateAction<Recipient>>;
}

export default function Recipients({ certificate, setRecipients, setSingleRecipient }: RecipientsProps) {
  const { t } = useTranslation()

  return (
    <div
      className="shadow-lg border sm:px-4 px-2 py-4 bg-secondary-background rounded-lg w-fit
                    flex flex-col items-center justify-center gap-5"
    >

      {/* RECIPTIENTS */}
      <Tabs defaultValue="manual" className="max-w-[300px] sm:max-w-full">
        <TabsList className="mx-auto w-fit">
          <TabsTrigger value="manual" className="cursor-pointer">{t(`cert.manual`)}</TabsTrigger>
          <TabsTrigger value="auto" className="cursor-pointer">{t(`cert.auto`)}</TabsTrigger>
        </TabsList>

        <TabsContent value="manual">
          <RecipientsManualTable
            certificate={certificate}
            // recipients={recipients}
            setRecipients={setRecipients}
            setSingleRecipient={setSingleRecipient}
          />
        </TabsContent>

        <TabsContent value="auto">
          <RecipientsAutoTable
            certificate={certificate}
            // recipients={recipients}
            setRecipients={setRecipients}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}
