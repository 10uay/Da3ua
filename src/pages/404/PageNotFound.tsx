import Breadcrumbs from "@/components/base/Breadcrumbs";
import NotFound from "./components/NotFound";

export default function PageNotFound() {
  return (
    <div className="container flex flex-col items-center md:gap-24 gap-14 w-full overflow-hidden sm:px-2">
      <Breadcrumbs title={["page-not-found"]} path={["home", "404"]} />

      <NotFound />
    </div>
  )
}

