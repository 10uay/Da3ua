import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { UseMutationResult } from '@tanstack/react-query'
import type { HandleGetManyResponse } from '../functions/handleGetClientDocuments'
import { Button } from '@/components/ui/button'
import { useTranslation } from 'react-i18next'

type SearchSetionProps = {
  email: string,
  setEmail: React.Dispatch<React.SetStateAction<string>>,
  mutationGetClientDocuments: UseMutationResult<HandleGetManyResponse, Error, void, unknown>
}


export default function SearchSetion({ email, setEmail, mutationGetClientDocuments }: SearchSetionProps) {
  const { t } = useTranslation()

  return (
    <div className='flex flex-wrap items-end justify-center gap-8 p-4 border rounded-lg w-fit mx-auto
                    shadow-lg text-center bg-secondary-background'>
      <div className="grid w-full max-w-sm items-center gap-3">
        <Label htmlFor="email" className='text-lg capitalize'>{t('common.enter_your_email')}</Label>
        <Input
          type="email"
          id="email"
          placeholder={t("common.here")}
          className="text-center mb-2 text-lg"
          value={email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setEmail(e.target.value);
          }}
        />
      </div>

      <Button
        className='cursor-pointer uppercase'
        onClick={() => mutationGetClientDocuments.mutate()}
        disabled={mutationGetClientDocuments.isPending}
      >
        {t('common.get them')}
      </Button>
    </div>
  )
}
