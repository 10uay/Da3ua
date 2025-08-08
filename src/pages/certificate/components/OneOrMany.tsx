import MainButton from '@/components/base/MainButton'

export default function OneOrMany() {
  return (
    <div className="flex md:flex-row flex-col items-center justify-center gap-14 px-2">
      <div className="max-w-[400px] bg-secondary-background rounded-global-value p-7 shadow-xl flex flex-col justify-center items-center
                        gap-7 w-full">
        <div><img src="/images/certificate.png" alt="certificate" className="w-20" /></div>

        <div className="flex flex-col justify-center items-center gap-1">
          <span className="text-center">We are her to help you make single certificate!</span>
        </div>

        <MainButton text="make one" path="make-one" />
      </div>

      <div className="max-w-[400px] bg-secondary-background rounded-global-value p-7 shadow-xl flex flex-col justify-center items-center
                        gap-7 w-full">
        <div className="flex">
          <img src="/images/certificates.png" alt="certificate" className="w-20" />
          <img src="/images/certificates.png" alt="certificate" className="w-20" />
          <img src="/images/certificates.png" alt="certificate" className="w-20 sm:block hidden" />
        </div>

        <div className="flex flex-col justify-center items-center gap-1">
          <span className="text-center">We are her to help you make many certificates!</span>
        </div>

        <MainButton text="make many" path="make-many" />
      </div>
    </div>
  )
}
