import Breadcrumbs from "@/components/base/Breadcrumbs";
import PricingSection from "./components/PricingSection";
import SuccessMetrics from "@/components/base/SuccessMetrics";
import ParallaxText from "@/components/base/ParallaxText";
import { useSearchParams } from "react-router-dom";
import { toast } from "@/utils/imports";
import Balance from "./components/Balance";

export default function Pricing() {
  const [searchParams] = useSearchParams();
  const success = searchParams.get("success");
  const lang = localStorage.getItem('lang')

  if (success === 'true') {
    toast.success(lang === 'en' ? "Payment completed successfully!" : "اكتمل الدفع بنجاح!");
  } else if (success === 'false') {
    toast.error(lang === 'en' ? 'Error while payment, try again later!' : "حدث خطأ أثناء الدفع، حاول مرة أخرى لاحقًا!");
  }

  return (
    <div className="container flex flex-col items-center md:gap-24 gap-14 overflow-hidden">
      <Breadcrumbs title={["pricing", "plan"]} path={["home", "pricing"]} />

      <Balance />

      <PricingSection />

      <ParallaxText text1="contact with Dawoh * " text2="Alresime Company " />

      <SuccessMetrics />
    </div>
  )
}
