import { Label } from '@/components/ui/label'
import type { Certificate } from '../types/certificate.type'
import { useTranslation } from 'react-i18next'

type CostProps = {
  certificate: Certificate,
  recipientsCount: number
}

export default function Cost({ certificate, recipientsCount }: CostProps) {
  const { t } = useTranslation()

  return (
    <div className="select-none flex flex-wrap gap-x-3 gap-y-7 justify-center items-center border capitalize
                    relative mx-auto w-fit bg-secondary-background shadow-lg rounded-lg sm:px-4 px-2 py-4"
    >
      <div className="flex flex-col space-y-1.5">
        <Label
          className="ms-2 text-start leading-7 text-md"
        >
          {t(`common.price`)}: {Number(certificate.price)} {t(`common.riyal`)}
          <br />
          {t(`common.recipients`)}: {recipientsCount}
          <br />
          {t(`common.total_cost`)}: {certificate.price * recipientsCount} {t(`common.riyal`)}
        </Label>
      </div>
    </div>
  )
}
