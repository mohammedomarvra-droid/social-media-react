import { Decode } from "../../../utils/decode-fun"
import { getMyPosts } from "../../Posts/api/get-post.api"
import { useQuery } from "@tanstack/react-query"
import FeedItem from "./FeedItem";

const userId = Decode()
export default function MyPosts() {

    

const { data, isLoading, isError } = useQuery({
    queryKey: ['myposts', userId],
    queryFn: () => getMyPosts(userId!),
    enabled: !!userId,
})

    if (isLoading) return <p className="text-center my-10">Loading your posts…</p>
    if (isError) return <p className="text-center my-10 text-red-600">Couldn’t load your posts. Refresh to try again.</p>

    return (
        <div className="max-w-xl mx-auto px-4">
            {data?.data?.posts?.map(post => <FeedItem key={post._id} post={post}></FeedItem>)}        </div>
    )
}