import { TextPressure } from "@/utils/imports";
import HeroSection from "./components/HeroSection";
import ParallaxText from "@/components/base/ParallaxText";
import SuccessMetrics from "@/components/base/SuccessMetrics";


export default function Home() {
  return (
    <div className="flex flex-col items-center gap-14 pb-10 relative">
      <div className="relative lg:w-[500px] w-[250px] select-none mx-auto">
        <TextPressure
          text="Dawoh"
          flex={true}
          alpha={false}
          stroke={false}
          width={true}
          weight={true}
          italic={true}
          textColor="#000"
          strokeColor="#ff0000"
          minFontSize={20}
        />
      </div>

      {/* HERO SECTION */}
      <HeroSection />

      <ParallaxText text1="Dawoh's guest * " text2="Dawoh's guest * " />

      <SuccessMetrics />

      <ParallaxText text1="Dawoh's guest * " text2="Dawoh's guest * " />
    </div>

  );
}
