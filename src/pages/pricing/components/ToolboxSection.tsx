import MainButton from "@/components/base/MainButton";
import TinyTitle from "@/components/base/TinyTitle";
import Tool, { type ITool } from "./Tool";



export default function ToolboxSection() {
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
    <div className="flex flex-col justify-center gap-14 w-full mx-auto">
      <div className="flex md:flex-row flex-col md:justify-between justify-center md:items-end items-center md:gap-14 gap-8
                      md:me-6">
        <div className="flex flex-col gap-2 items-center md:items-start justify-center">
          <TinyTitle text="creative toolkit" />

          <h1 className="text-5xl capitalize font-semibold md:text-start text-center">Our toolbox for
            <span className="dark:text-main-color text-secondary-color"> innovation</span>
          </h1>
        </div>

        <MainButton text="Contact us" />
      </div>

      <div className="flex flex-wrap justify-center items-center gap-7">
        {tools.map((item, index) => (
          <Tool icon={item.icon} name={item.name} key={index} />
        ))}
      </div>

    </div>
  )
}
