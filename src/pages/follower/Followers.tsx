import { Breadcrumbs, useEffect } from "@/utils/imports";
import { toast, useState } from "@/utils/imports";
import { useMutation } from "@tanstack/react-query";
import { useGlobals } from "@/context/GlobalContext";
import type { Follower } from "./types/Follower";
import { handleGetFollowers } from "./functions/handleGetFollowers";
import FollowersTable from "@/components/originui/comp-478-followers";
import Loader from "@/components/base/Loader";
import NoResults from "@/components/base/NoResults";

export default function Followers() {
  const { domain } = useGlobals()
  // const defaultFollower: Follower = {
  //   id: "",
  //   username: "",
  //   email: "",
  //   serialNumber: 0,
  //   updatedAt: undefined
  // }
  const [followers, setFollowers] = useState<Follower[]>([])

  // GET ALL DOCUMENTS
  const mutationGetFollowers = useMutation({
    mutationFn: () => handleGetFollowers(domain),
    onError: (err: Error) => {
      toast.error(err.message)
    },
    onSuccess: (res) => {
      setFollowers(res.followers);
      // toast.success(res.message);
      toast.success("followers_fetched_successfully");
    }
  });

  useEffect(() => {
    mutationGetFollowers.mutate()
  }, [])

  console.log(followers)

  return (
    <div className="container mx-auto flex flex-col gap-14 overflow-hidden sm:px-2">
      <Breadcrumbs title={["followers"]} path={["home", "followers"]} />

      {followers.length === 0 ? (
        <NoResults />
      ) :
        mutationGetFollowers.isPending ? (
          <Loader />
        ) : (
          <FollowersTable followers={followers} />
        )}
    </div>
  )
}
