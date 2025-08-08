import MainButton from "@/components/base/MainButton";




export default function NotFound() {
  return (
    <div className="flex flex-col gap-14 sm:max-w-[600px] max-w-[220px]">
      <div>
        <img src="/images/404.png" alt="404" className="w-60 drop-shadow-2xl drop-shadow-gray-300 dark:drop-shadow-none" />
        <h2 className="mt-5 capitalize text-center">this page is not found</h2>
      </div>

      <MainButton text="go back to home" />
    </div>
  )
}
