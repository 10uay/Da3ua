import MainButton from "@/components/base/MainButton";
import TinyTitle from "@/components/base/TinyTitle";
import Tool, { type ITool } from "./Tool";
import { useTranslation } from "react-i18next";



export default function ToolboxSection() {
  const { t } = useTranslation()

  const tools: ITool[] = [
    { icon: "figma.png", name: "figma" },
    { icon: "framer.png", name: "framer" },
    { icon: "illustrator.png", name: "illustrator" },
    { icon: "incopy.png", name: "incopy" },
    { icon: "indesign.png", name: "indesign" },
    { icon: "photoshop.png", name: "photoshop" },
    { icon: "xd.png", name: "xd" },
    { icon: "lightroom.png", name: "lightroom" },

  ]

  return (
    <div className="flex flex-col justify-center gap-14 w-full mx-auto sm:px-4 px-2">
      <div className="flex md:flex-row flex-col md:justify-between justify-center md:items-end items-center md:gap-14 gap-8
                      md:me-6">
        <div className="flex flex-col gap-2 items-center md:items-start justify-center">
          <TinyTitle text="creative_toolkit" />

          <h1 className="text-5xl capitalize font-semibold md:text-start text-center">{t("about.toolbox.headingPrefix")}{" "}
            <span className="dark:text-main-color text-secondary-color"> {t("about.toolbox.headingHighlight")}</span>
          </h1>
        </div>

        <MainButton text="contact_us" path="/contact-us" />
      </div>

      <div className="flex flex-wrap justify-center items-center gap-7">
        {tools.map((item, index) => (
          <Tool icon={item.icon} name={item.name} key={index} />
        ))}
      </div>

    </div>
  )
}
