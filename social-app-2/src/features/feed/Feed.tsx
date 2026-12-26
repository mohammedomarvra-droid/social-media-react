import { getFeed } from "./feed.api"
import FeedItem from "./componenest/FeedItem"
import { useQuery } from "@tanstack/react-query"
import { toast } from "react-toastify"
import CreatePost from "../Posts/CreatePost"
import SideMenu from "./componenest/SideMune"
import { ImSpinner3 } from "react-icons/im"
export default function Feed() {


  const { data, isError, isLoading, error } = useQuery({
    queryKey: ['feed'], queryFn: getFeed,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchInterval: 10000,

  })
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div>
          <ImSpinner3 className="animate-spin text-6xl text-blue-600" />
        </div>
      </div>
    )
  }



  if (isError)
    toast.error(error.message)

  // import { useQueryFatch } from "./memo/useFeatch"
  // const {data,isLoading,isError,error}=useQueryFatch('feed',getFeed)=>feed



  return (
    <>
      <SideMenu />

      <div className="w-[60%] mx-auto">
        <CreatePost />
        {data?.data?.posts?.map(post => <FeedItem key={post._id} post={post} />)}
      </div>
    </>
  )
}
