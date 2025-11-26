import { useGlobals } from "@/context/GlobalContext";
import { Breadcrumbs, toast, useState } from "@/utils/imports";
import { handleGetClientDocuments } from "./functions/handleGetClientDocuments";
import type { ClientDocuments } from "./types/ClientDocuments";
import { useMutation } from "@tanstack/react-query";
import SearchSetion from "./components/SearchSetion";
import ClientDocumentsTable from "@/components/originui/comp-478-client-documents";
import ParallaxText from "@/components/base/ParallaxText";
import { useTranslation } from "react-i18next";

export default function Client() {
  const { domain } = useGlobals()
  const defaultData: ClientDocuments = {
    id: "",
    username: "",
    email: "",
    serialNumber: 0,
    documents: [{
      id: "",
      path: "",
      certificateName: "",
      userName: "",
      createdAt: undefined,
    }]
  }
  const [data, setData] = useState<ClientDocuments>(defaultData)
  const [email, setEmail] = useState<string>("")
  const { t } = useTranslation()

  // GET CLIENT'S DOCUMENTS
  const mutationGetClientDocuments = useMutation({
    mutationFn: () => handleGetClientDocuments(domain, email),
    onError: (err: Error) => {
      toast.error(err.message)
    },
    onSuccess: (res) => {
      setData(res.follower);
      toast.success(t("common.documents_fetched_successfully"));
      // toast.success(res.message); 
    }
  });


  return (
    <div className="container mx-auto flex flex-col gap-14 overflow-hidden sm:px-2">
      <Breadcrumbs title={["client"]} path={["home", "client"]} />

      <ParallaxText text1="Dawoh's guest * " text2="Dawoh's guest * " />

      <SearchSetion
        email={email}
        setEmail={setEmail}
        mutationGetClientDocuments={mutationGetClientDocuments}
      />

      <ParallaxText text1="Alresime Company " text2="Alresime Company " />

      {
        data.id &&
        <ClientDocumentsTable data={data} />
      }
    </div>
  )
}
