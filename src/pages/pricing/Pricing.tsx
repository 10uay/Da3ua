import Breadcrumbs from "@/components/base/Breadcrumbs";
import PricingSection from "./components/PricingSection";
import SuccessMetrics from "@/components/base/SuccessMetrics";
import ParallaxText from "@/components/base/ParallaxText";
import Footer from "@/components/base/Footer";
import ToolboxSection from "./components/ToolboxSection";

export default function Pricing() {
  return (
    <div className="flex flex-col md:gap-24 gap-14 overflow-hidden px-2">
      <Breadcrumbs title={["pricing", "plan"]} path={["home", "pricing"]} />

      <PricingSection />

      <ParallaxText />

      <SuccessMetrics />

      <ToolboxSection />

      <Footer />
    </div>
  )
}
