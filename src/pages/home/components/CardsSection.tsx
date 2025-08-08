import NastyZebraCard from "@/components/NastyZebraCard"

export default function CardsSection() {
  return (
    <div dir="rtl" className="flex flex-wrap gap-4 justify-center items-center px-5">
      <NastyZebraCard text="شهادات المتدربين" afterHoverText="استلم الشهادات الخاصة بكل سهولة" />
      <NastyZebraCard text="شهادات الشكر والإنجازات" afterHoverText="خليناها أسهل من أي وقت!" />
      <NastyZebraCard text="التبريكات و التهاني" afterHoverText="شاركها مع الآخرين" />
    </div>
  )
}
