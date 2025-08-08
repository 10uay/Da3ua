import CircularText from "@/components/bits/TextAnimations/CircularText/CircularText";
import { CircleArrowOutUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";


export default function SuccessMetrics() {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/contact-us");
  }

  return (
    <div className="sm:px-2">
      <div className="dark:bg-main-color bg-secondary-color sm:rounded-global-value text-black
                      flex md:flex-row flex-col gap-14 items-center justify-center
                      md:py-22 py-10 md:px-10 px-6 md:text-start text-center">

        <div className="flex flex-col gap-10 md:items-start items-center justify-center font-semibold">
          <p className="md:text-xl text-[#161616] leading-8 max-w-[1000px]">
            We specialize in delivering innovative and impactful design solutions that elevate brands and drive results.
            From digital experiences to print media, our team of creative professionals is dedicated
            to transforming ideas into compelling visual stories that resonate with audiences.
            With a focus on creativity, strategy, and client collaboration.
          </p>

          <div className="flex md:flex-row flex-col md:gap-10 gap-5 justify-start items-center md:ps-5">
            <div className="flex flex-col gap-1 md:items-start items-center justify-start md:border-r-[1px] border-gray-500 md:pr-10">
              <span className="text-2xl">45+</span>
              <span className="capitalize">project completed</span>
            </div>

            <div className="flex flex-col gap-1 md:items-start items-center justify-start md:border-r-[1px] border-gray-500 md:pr-10">
              <span className="text-2xl">15+</span>
              <span className="capitalize">years of experience</span>
            </div>

            <div className="flex flex-col gap-1 md:items-start items-center justify-start">
              <span className="text-2xl">100+</span>
              <span className="capitalize">client satisfaction</span>
            </div>
          </div>
        </div>

        <div className='relative'>
          <CircularText
            text="Contact Now * Contact Now * Contact Now * "
            onHover="goBonkers"
            spinDuration={14}
            className="w-[220px] h-[220px] dark:!bg-black !bg-black text-white" 
          />
          <CircleArrowOutUpRight size={24}
            onClick={handleClick}
            className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer
                        dark:bg-main-color bg-secondary-color dark:text-black text-black w-13 h-13 p-3 rounded-4xl overflow-visible' />
        </div>
      </div>
    </div>
  )
}
