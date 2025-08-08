import Footer from "@/components/base/Footer";
import { Breadcrumbs, toast, useState } from "@/utils/imports";
import PaginationCerts from "./components/PaginationCerts";
import type { Certificate } from "./types/certificate.type";
import FilterCerts from "./components/FilterCerts";
import { useLazyQuery } from "@apollo/client";
import { GET_CERTIFICATES } from "./graphql/queries";
import type { Filter } from "./types/filter.type";
import CertificateList from "./components/CertificateList";

export default function CertificateHome() {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [filters, setFilters] = useState<Filter>({
    classification: "congratulations",
    accessibility: "public",
    language: "AR",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const [totalPages, setTotalPages] = useState(1);

  const [fetchCertificates, { loading }] = useLazyQuery(GET_CERTIFICATES, {
    onCompleted: (data) => {
      setCertificates(data.certificates.items); // assuming response shape is { certificates: { items, totalItems } }
      const totalItems = data.certificates.totalItems;
      setTotalPages(Math.ceil(totalItems / pageSize));
    },
    onError: () => toast.error('failed to get certificates')
  });

  // On initial load or on filter change
  const handleSearch = (newFilters: Filter) => {
    setFilters(newFilters);
    setCurrentPage(1);
    fetchCertificates({
      variables: {
        filters: newFilters,
        pagination: {
          page: 1,
          limit: pageSize,
        },
      },
    });
  };

  // When clicking pagination
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    fetchCertificates({
      variables: {
        filters,
        pagination: {
          page,
          limit: pageSize,
        },
      },
    });
  };

  return (
    <div className="container mx-auto flex flex-col gap-14 overflow-hidden sm:px-2">
      <Breadcrumbs title={["Certificates"]} path={["home", "certificates"]} />

      <div className="flex flex-col justify-center items-center gap-5">
        <FilterCerts onSearch={handleSearch} loading={loading} />

        {
          certificates.length === 0 ?
            (<div className="uppercase my-10 flex flex-col items-center justify-center gap-3 text-gray-500">
              <img src="/images/man.png" alt="there is no certificate" className="w-40" />
              no certificates
            </div>)
            : <CertificateList certificates={certificates} />
        }

        <PaginationCerts
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      </div>


      <Footer />
    </div>
  )
}
