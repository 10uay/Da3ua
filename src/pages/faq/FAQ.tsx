import { Breadcrumbs } from "@/utils/imports";
import Faqs from "./components/Faqs";
import Footer from "@/components/base/Footer";

export default function FAQ() {
  return (
    <div className="flex flex-col md:gap-24 gap-14 sm:px-2">
      <Breadcrumbs title={["FAQs"]} path={["home", "faq"]} />

      <Faqs />

      <Footer />
    </div>
  )
}
