import { Redo } from "lucide-react"
import MainButton from "@/components/base/MainButton"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"

interface AccordionProps {
  question: string
  ans: string
}

export default function Faqs() {
  const accordions: {
    title: string
    content: AccordionProps[]
  }[] = [
      {
        title: "General information FAQs",
        content: [
          {
            question: "What services does your agency provide?",
            ans: "We specialize in including graphic design, branding, website design and development, UX/UI design, social media marketing, digital advertising, video production, and content creation."
          },
          {
            question: "What services does your agency provide?",
            ans: "We specialize in including graphic design, branding, website design and development, UX/UI design, social media marketing, digital advertising, video production, and content creation."
          },
          {
            question: "What services does your agency provide?",
            ans: "We specialize in including graphic design, branding, website design and development, UX/UI design, social media marketing, digital advertising, video production, and content creation."
          },
          {
            question: "What services does your agency provide?",
            ans: "We specialize in including graphic design, branding, website design and development, UX/UI design, social media marketing, digital advertising, video production, and content creation."
          }
        ]
      }, {
        title: "General information FAQs",
        content: [
          {
            question: "What services does your agency provide?",
            ans: "We specialize in including graphic design, branding, website design and development, UX/UI design, social media marketing, digital advertising, video production, and content creation."
          },
          {
            question: "What services does your agency provide?",
            ans: "We specialize in including graphic design, branding, website design and development, UX/UI design, social media marketing, digital advertising, video production, and content creation."
          },
          {
            question: "What services does your agency provide?",
            ans: "We specialize in including graphic design, branding, website design and development, UX/UI design, social media marketing, digital advertising, video production, and content creation."
          },
          {
            question: "What services does your agency provide?",
            ans: "We specialize in including graphic design, branding, website design and development, UX/UI design, social media marketing, digital advertising, video production, and content creation."
          }
        ]
      }, {
        title: "General information FAQs",
        content: [
          {
            question: "What services does your agency provide?",
            ans: "We specialize in including graphic design, branding, website design and development, UX/UI design, social media marketing, digital advertising, video production, and content creation."
          },
          {
            question: "What services does your agency provide?",
            ans: "We specialize in including graphic design, branding, website design and development, UX/UI design, social media marketing, digital advertising, video production, and content creation."
          },
          {
            question: "What services does your agency provide?",
            ans: "We specialize in including graphic design, branding, website design and development, UX/UI design, social media marketing, digital advertising, video production, and content creation."
          },
          {
            question: "What services does your agency provide?",
            ans: "We specialize in including graphic design, branding, website design and development, UX/UI design, social media marketing, digital advertising, video production, and content creation."
          }
        ]
      },
    ]

  return (
    <div className="flex flex-col md:flex-row gap-12 justify-center md:items-start items-center px-2">
      {/* filter & mailer*/}
      <div className="flex flex-col gap-14 justify-start items-center md:basis-1/3 md:sticky md:top-7 md:self-start">
        <div className="px-7 py-2 bg-secondary-background flex flex-col rounded-global-value shadow-xl w-full">
          {accordions.map((item, index) => (
            <a href={`#faq-${index + 1}`}
              className="flex justify-between items-center text-primary hover:text-white py-5
                          border-b-[1px] last:border-b-0 border-gray-600 
                        transition-all duration-200 ease-in-out"
              key={index}>
              {item.title}
              <Redo />
            </a>
          ))}
        </div>

        <div className="bg-secondary-background rounded-global-value p-7 shadow-xl flex flex-col justify-center items-center
                        gap-7 w-full">
          <div><img src="/images/message.png" alt="message" className="w-20" /></div>

          <div className="flex flex-col justify-center items-center gap-1">
            <span className="text-center">We always available to discus with you</span>
            <a href="mailto:info@dawoh.com" className="font-semibold dark:text-[#D7D7D7]">info@dawoh.com</a>
          </div>

          <MainButton text="contact us" />
        </div>
      </div>

      {/* faqs */}
      <div className="flex flex-col gap-14 justify-start items-start md:basis-2/3">
        {accordions.map((item, index) => (
          <div
            key={index}
            id={`faq-${index + 1}`}
            className="flex flex-col gap-7 justify-start items-start w-full flex-1"
          >
            <h1 className="text-main-text-color md:text-5xl text-3xl font-semibold px-2">{item.title}</h1>
            <Accordion
              type="single"
              collapsible
              defaultValue="item-1"
              key={index}
              className="flex flex-col gap-3 justify-start items-start w-full flex-1 cursor-pointer"
            >
              {item.content.map((acc, index) => (
                <AccordionItem
                  value={`item-${index + 1}`}
                  className="!border-2 mb-0 py-5 px-8 rounded-4xl w-full flex-1 group"
                >
                  <AccordionTrigger
                    className="md:text-xl text-lg text-main-text-color font-semibold p-0 !cursor-pointer
                            group-data-[state=open]:dark:text-main-color group-data-[state=open]:text-secondary-color"
                  >
                    {acc.question}
                  </AccordionTrigger>
                  <AccordionContent className="pt-5 text-[16px]">
                    {acc.ans}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </div>
  )
}
