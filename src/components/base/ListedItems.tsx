import { CircleCheck } from 'lucide-react'

export default function ListedItems({ items }: { items: string[] }) {
  return (
    <div className='flex flex-col gap-3 items-start justify-items-start'>
      {items.map((text, index) => (
        <div className="flex gap-2 items-center" key={index}>
          <CircleCheck size={22} className='dark:bg-main-color dark:text-black text-secondary-color rounded-full' />
          <p>{text}</p>
        </div>
      ))}
    </div>
  )
}
