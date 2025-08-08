import './Tool.css'

export interface ITool {
  icon: string
  name: string
}

export default function Tool({ icon, name }: ITool) {
  return (
    <div className='tool overflow-hidden flex gap-5 justify-start items-center p-5 border-2 rounded-[20px] w-[290px]
                    hover:after:dark:bg-main-color hover:after:bg-secondary-color
                    hover:before:dark:bg-main-color hover:before:bg-secondary-color
                    hover:shadow-xl'>
      <div className="p-2 w-14 h-14 border-2 rounded-xl bg-secondary-background">
        <img src={`/images/tools/${icon}`} alt={name} className="h-full mx-auto bg-cover" loading='lazy' />
      </div>

      <div className="flex flex-col gap-1 justify-center items-start capitalize">
        <span className="font-semibold text-xl">{name}</span>
        <span>design tool</span>
      </div>
    </div>
  )
}
