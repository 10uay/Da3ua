import { Label } from "@/components/ui/label";
import type { Certificate } from "../types/certificate.type";
import { useTranslation } from "react-i18next";

type CertificateEntriesProps = {
  certificate: Certificate;
};

export default function CertificateDetails({ certificate }: CertificateEntriesProps) {
  const { t } = useTranslation()

  return (
    <div className="select-none flex flex-wrap gap-x-3 gap-y-7 justify-center items-center border
                    relative mx-auto w-fit bg-secondary-background shadow-lg sm:rounded-lg sm:px-4 px-2 py-4"
    >
      {/* ACCESSIBILITY */}
      <div className="flex flex-col space-y-1.5">
        <Label
          className="ms-2 text-start"
        >
          {t("cert.accessibility")}: {t(`cert.${certificate?.accessibility}`) ?? "--"}
        </Label>
      </div>

      {/* OWNER */}
      {/* {
        certificate.accessibility === 'private' && <div className="flex flex-col space-y-1.5">
        <Label
          className="ms-2 text-start"
        >
          {t("cert.owner")}: {certificate?.owner ?? "--"}
        </Label>
      </div>
      } */}

      {/* NAME */}
      <div className="flex flex-col space-y-1.5">
        <Label
          className="ms-2 text-start"
        >
          {t("cert.name")}: {certificate?.name ?? "none"}
        </Label>
      </div>

      {/* CLASSIFICATION */}
      <div className="flex flex-col space-y-1.5">
        <Label
          htmlFor="language"
          className="ms-2 text-start"
        >
          {t("cert.classification")}: {t(`cert.${certificate?.classification}`) ?? "--"}
        </Label>
      </div>

      {/* PRICE */}
      <div className="flex flex-col space-y-1.5">
        <Label
          className="ms-2 text-start"
        >
          {t("cert.price")}: {certificate?.price ?? "--"}
        </Label>
      </div>

      {/* LANGUAGE */}
      <div className="flex flex-col space-y-1.5">
        <Label
          className="ms-2 text-start"
        >
          {t("cert.language")}: {certificate?.language ?? "--"}
        </Label>
      </div>
    </div>
  )
}
