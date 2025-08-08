import { Sparkles } from "lucide-react";

interface TinyTitleProps {
  text: string;
}

export default function TinyTitle({ text }: TinyTitleProps) {
  return (
    <div className="flex gap-2 items-center justify-start">
      {/* ICON */}
      <Sparkles size={20} className='dark:text-main-color text-secondary-color' />
      {/* TITLE */}
      <span className="capitalize font-semibold">{text}</span>
    </div>
  )
}
