import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router-dom'
import { getPostDeatils } from './API/get-post-details'
import FeedItem from '../feed/componenest/FeedItem'

export default function PostDetails() {
    const {id} = useParams()
    const {data,isError,isLoading}= useQuery({queryKey:['postdetails',id],queryFn:()=>getPostDeatils(id!)})
    console.log(data?.data);
    
    if(isLoading) return <h2>loding</h2>
    if(isError) return <h2>faild to load</h2>
  return (
    <div>
      <FeedItem post={data?.data?.post}></FeedItem>
    </div>
  )
}

