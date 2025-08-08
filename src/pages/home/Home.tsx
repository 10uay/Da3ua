import CardsSection from "./components/CardsSection";
import { TextPressure } from "@/utils/imports";
import HeroSection from "./components/HeroSection";
// import LightRays from "@/components/bits/Backgrounds/LightRays/LightRays";


export default function Home() {
  return (
    <div className="flex flex-col gap-10 pb-10 relative">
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

      {/* <LightRays
        raysOrigin="top-center"
        raysColor="#00ffff"
        raysSpeed={1.5}
        lightSpread={0.8}
        rayLength={1.2}
        followMouse={true}
        mouseInfluence={0.1}
        noiseAmount={0.1}
        distortion={0.05}
        className="custom-rays "
      /> */}

      {/* HERO SECTION */}
      <HeroSection />

      {/* CARDS SECTION */}
      <div className="mt-10 mx-auto text-center ">
        <p className="mb-5 text-3xl">شهادانتا</p>
        <CardsSection />
      </div>

    </div>

  );
}
