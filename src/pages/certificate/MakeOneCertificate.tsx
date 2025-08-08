import Footer from "@/components/base/Footer";
import { Breadcrumbs } from "@/utils/imports";

export default function MakeOneCertificate() {
  return (
    <div className="container mx-auto flex flex-col md:gap-24 gap-14 overflow-hidden sm:px-2">
      <Breadcrumbs title={["make", "one"]} path={["home", "certificate", "make one"]} />

      

      <Footer />
    </div>
  )
}
