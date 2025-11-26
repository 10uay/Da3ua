import { Breadcrumbs, useEffect } from "@/utils/imports";
import { toast, useState } from "@/utils/imports";
import { useMutation } from "@tanstack/react-query";
import { useGlobals } from "@/context/GlobalContext";
import type { FollowerWithDocuments } from "./types/FollowerWithDocuments";
import { handleGetFollowerWithDocuments } from "./functions/handleGetFollowerWithDocuments";
import FollowerWithDocumentsTable from "@/components/originui/comp-478-follower-documents";
import Loader from "@/components/base/Loader";
import { useParams } from "react-router-dom";
import NoResults from "@/components/base/NoResults";

export default function Follower() {
  const { domain } = useGlobals()
  const defaultData: FollowerWithDocuments = {
    id: "",
    username: "",
    email: "",
    serialNumber: 0,
    createdAt: undefined,
    documents: [{
      id: "",
      path: "",
      certificateName: "",
      createdAt: undefined,
    }]
  }
  const [data, setData] = useState<FollowerWithDocuments>(defaultData)

  const { followerId } = useParams();

  // GET ALL DOCUMENTS
  const mutationGetFollowerWithDocuments = useMutation({
    mutationFn: () => handleGetFollowerWithDocuments(domain, followerId),
    onError: (err: Error) => {
      toast.error(err.message)
    },
    onSuccess: (res) => {
      setData(res.follower);
      toast.success(res.message);
      // toast.success("Documents fetched successfully!");
    }
  });

  useEffect(() => {
    if (followerId)
      mutationGetFollowerWithDocuments.mutate()
  }, [followerId])

  return (
    <div className="container mx-auto flex flex-col gap-14 overflow-hidden sm:px-2">
      <Breadcrumbs title={[data.username]} path={["home", "followers", String(data.serialNumber)]} />

      {
        mutationGetFollowerWithDocuments.isPending ? <Loader />
          : mutationGetFollowerWithDocuments.error ? <NoResults />
            : <FollowerWithDocumentsTable data={data} />
      }
    </div>
  )
}
