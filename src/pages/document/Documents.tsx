import { Breadcrumbs, useEffect } from "@/utils/imports";
import { toast, useState } from "@/utils/imports";
import { useMutation } from "@tanstack/react-query";
import type { Document } from "./types/Document.type";
import { handleGetDocuments } from "./functions/handleGetDocuments";
import { useGlobals } from "@/context/GlobalContext";
import DocumentsTable from "@/components/originui/comp-478-documents";
import NoResults from "@/components/base/NoResults";
import Loader from "@/components/base/Loader";
import { useTranslation } from "react-i18next";

export default function Documents() {
  const { domain } = useGlobals()
  const defaultDocument: Document = {
    success: true,
    username: "",
    email: "",
    path: ""
  }
  const [documents, setDocuments] = useState<Document[]>([defaultDocument])
  const { t } = useTranslation()

  // GET ALL DOCUMENTS
  const mutationGetDocuments = useMutation({
    mutationFn: () => handleGetDocuments(domain),
    onError: (err: Error) => {
      toast.error(err.message)
    },
    onSuccess: (res) => {
      setDocuments(res.documents);
      toast.success(t("common.documents_fetched_successfully"));
      // toast.success(res.message);
    }
  });

  useEffect(() => {
    mutationGetDocuments.mutate()
  }, [])

  return (
    <div className="container mx-auto flex flex-col gap-14 overflow-hidden sm:px-2">
      <Breadcrumbs title={["documents"]} path={["home", "documents"]} />

      {documents.length === 0 ? (
        <NoResults />
      ) :
        mutationGetDocuments.isPending ? (
          <Loader />
        ) : (
          <DocumentsTable documents={documents} />
        )}
    </div>
  )
}
