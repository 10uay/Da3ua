import { Breadcrumbs, toast, useState } from "@/utils/imports";
import PaginationCerts from "./components/PaginationCerts";
import type { Certificate } from "./types/certificate.type";
import FilterCerts from "./components/FilterCerts";
import type { Filter } from "./types/filter.type";
import CertificateList from "./components/CertificateList";
import { useGlobals } from "@/context/GlobalContext";
import { handleGetMany } from "./functions/handleGetMany";

export default function CertificateHome() {
  const { domain } = useGlobals()
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [filters, setFilters] = useState<Filter>({
    classification: "congratulations",
    accessibility: "public",
    language: "AR",
    name: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const loadCertificates = async (page: number = 1, appliedFilters: Filter = filters) => {
    try {
      setLoading(true);
      const data = await handleGetMany(domain, appliedFilters, page, pageSize);
      setCertificates(data.items);
      setTotalPages(data.totalPages);
      toast(data.message);
    } catch (error: any) {
      // console.error(error);
      // toast.error("Failed to fetch certificates");
      toast.error(error?.message);
    } finally {
      setLoading(false);
    }
  };

  // On initial load or filter change
  const handleSearch = (newFilters: Filter) => {
    setFilters(newFilters);
    setCurrentPage(1);
    loadCertificates(1, newFilters);
  };

  // When clicking pagination
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    loadCertificates(page);
  };

  // console.log(certificates)
  return (
    <div
      className="container mx-auto flex flex-col gap-14 overflow-hidden sm:px-2"
      onLoad={() => handleSearch(filters)}
    >
      <Breadcrumbs title={["certificates"]} path={["home", "certificates"]} />

      <div className="flex flex-col justify-center items-center gap-5">
        <FilterCerts onSearch={handleSearch} loading={loading} />

        <CertificateList certificates={certificates} domain={domain} />

        <PaginationCerts
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  )
}
