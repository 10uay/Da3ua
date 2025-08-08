import Breadcrumbs from "@/components/base/Breadcrumbs";
import NotFound from "./components/NotFound";
import Footer from "@/components/base/Footer";



export default function PageNotFound() {
  return (
    <div className="flex flex-col items-center md:gap-24 gap-14 overflow-hidden sm:px-2">
      <Breadcrumbs title={["page not found", ""]} path={["home", "404"]} />

      <NotFound />

      <Footer />
    </div>
  )
}

