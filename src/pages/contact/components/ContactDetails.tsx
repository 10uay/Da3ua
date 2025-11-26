import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@/components/ui/timeline"
import { useTranslation } from "react-i18next"

type TimelineItemType = {
  id: number
  title: string
  description: string
  date: string
  link: string
}

export default function ContactDetails() {
  const { t } = useTranslation()
  const lang = localStorage.getItem('lang')

  const items = t("contact_us.timelineItems", { returnObjects: true }) as TimelineItemType[]

  return (
    <div className="flex md:flex-row flex-col gap-2 items-center justify-center">
      {/* image of planet */}
      <img src="/images/contact-us.png" alt="Contact Details" className={`${lang === 'ar' && "scale-x-[-1]"} "drop-shadow-2xl"`} />

      {/* details */}
      <div className="px-2">
        <Timeline defaultValue={3}>
          {items.map((item) => (
            <TimelineItem key={item.id} step={item.id}>
              <TimelineHeader>
                <TimelineSeparator />
                <TimelineTitle className="-mt-0.5 text-lg">{item.title}</TimelineTitle>
                <TimelineIndicator />
              </TimelineHeader>
              <TimelineContent>
                {item.description}
                <TimelineDate className="mt-2 mb-0">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dark:text-main-color text-secondary-color hover:underline text-[16px]"
                  >
                    {item.date}
                  </a>
                </TimelineDate>
              </TimelineContent>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </div>
  )
}
