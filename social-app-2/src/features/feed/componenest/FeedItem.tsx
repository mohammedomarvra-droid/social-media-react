import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import CreateComment from '../../comments/component/CreateComment'
import type { Post } from '../interfaces/feed.interface'
import { getComment } from '../../comments/component/apis/comment.api'
import CommentItem from '../../comments/component/CommentItem'
import type { CommentInterface } from '../../comments/interfaces/comment-item.api.'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Decode } from '../../../utils/decode-fun'
import DropDownCom from '../../comments/component/DropDown'
import { likePost } from '../../Posts/api/post-like.api'
import { timeAgo } from '../../../utils/timeAgo'

export default function FeedItem({ post }: { post: Post }) {

    const [viewAll, setView] = useState<boolean>(false)
    const [viewCmment, setViewComment] = useState<boolean>(false)
    const navigate = useNavigate()

    const { data} = useQuery({
        queryKey: ['comments', post._id], queryFn: () => getComment(post._id),
        select(data) {
            return data?.data?.data?.comments
        },
    })

    const commentArr: CommentInterface[] = data || []

    const q = useQueryClient()

    const { mutate, data: likePostss } = useMutation({
        mutationFn: likePost,
        onSuccess: () => {
            q.invalidateQueries({ queryKey: ['feed'] })
        }
    })

    function likeDateFun() {
        mutate(post._id)
    }

    function toogleView() {
        setView(!viewAll)
    }
    function toogleComment() {
        setViewComment(!viewCmment)
    }





    function TopComments() {
        return [...commentArr].sort((a, b) => b.likes.length - a.likes.length) || [...commentArr].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }

    function nafigateToProfile() {
        navigate(`/profile/${post.user._id}`)
    }




    return (
        <div className="bg-white  text-white dark:bg-gray-800 border linkedin-border rounded-lg shadow-sm my-10 w-full overflow-hidden">
            <div className="p-4">

                <div className="flex justify-between items-start mb-3">
                    <div onClick={nafigateToProfile} className="flex items-center space-x-3 cursor-pointer">
                        <img className="w-12 h-12 rounded-full object-cover flex-shrink-0 "
                            src={post.user.photo}
                            alt="channel Av" />
                        <div className="text-sm min-w-0">
                            <a href="#" className="font-semibold text-gray-900 hover:underline hover:text-blue-700 dark:hover:text-blue-400">
                                {post.user.name}
                            </a>
                            <p className="text-xs text-gray-900 truncate ">
                                {timeAgo(post.createdAt)}
                            </p>

                        </div>
                    </div>
                    {post?.user?._id === Decode() &&
                        <DropDownCom id={post._id} body={post.body} />

                    }
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z"></path></svg>

                </div>

                <div className="text-sm text-gray-900 mb-3 breakWords">
                    <Link to={`/postdetails/${post._id}`}>

                        <p>{post.body}</p>
                    </Link>
                </div>

                {post.image && <div className="mb-3 -mx-4 sm:mx-0 sm:rounded-lg overflow-hidden">
                    <img src={post.image}
                        alt="Post media content" className="w-full object-fill h-75 object-center" />
                </div>}

                <div className="flex items-center justify-between text-xs text-secondary mb-2">
                    <div className="flex items-center space-x-1">
                        <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20"><path xmlns="http://www.w3.org/2000/svg" d="M19.2412 4.48567C19.4084 4.45613 19.9017 4.38771 20.2409 4.80362C20.58 5.21954 20.4137 5.68895 20.3511 5.84684C20.2781 6.03091 20.1551 6.24781 20.0394 6.45186L14.2096 16.7397C13.7833 17.492 13.4223 18.1292 13.0837 18.5655C12.7444 19.0026 12.2569 19.4636 11.5438 19.4106C10.8307 19.3576 10.4168 18.8296 10.1458 18.3471C9.87545 17.8656 9.61259 17.1821 9.30222 16.375L8.57848 14.4932C8.50596 14.3047 8.46511 14.1997 8.42906 14.1229C8.41301 14.0887 8.40261 14.0706 8.39685 14.0614C8.39411 14.0571 8.39245 14.0548 8.39182 14.0539L8.39101 14.0529L8.39007 14.052L8.38679 14.0492L8.38312 14.0463C8.37454 14.0397 8.35748 14.0276 8.325 14.0083C8.25203 13.965 8.1515 13.9143 7.97081 13.8239L6.98271 13.3299C6.10066 12.8889 5.36544 12.5213 4.86354 12.1752C4.37714 11.8398 3.83065 11.3379 3.88886 10.5671C3.94707 9.7963 4.56273 9.38216 5.09398 9.12362C5.64217 8.85684 6.42424 8.60385 7.36252 8.30033L18.5857 4.66928C18.8089 4.59697 19.0462 4.52011 19.2412 4.48567Z" fill="#000000" /></svg>
                        <span className="hover:text-blue-600 hover:underline cursor-pointer">235</span>
                    </div>
                    <div className="space-x-2">
                        <span>•</span>
                        <span className="hover:text-blue-600 hover:underline cursor-pointer">{post.sharesCount}</span>
                    </div>
                </div>

                <div className="border-t linkedin-border pt-2 flex justify-around text-sm font-medium text-gray-600 dark:text-gray-300">
                    <button onClick={likeDateFun} aria-label="Like" className="flex items-center space-x-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded w-full justify-center transition-colors duration-150">
                        {!likePostss?.data?.liked ? <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path xmlns="http://www.w3.org/2000/svg" fillRule="evenodd" clipRule="evenodd" d="M19.1959 6.98709C17.5699 4.89134 14.3061 5.24282 13.1635 7.63669C12.6965 8.61527 11.3035 8.61527 10.8365 7.63669C9.69394 5.24282 6.43011 4.89135 4.8041 6.98709L4.49475 7.38581C3.08665 9.2007 3.28996 11.7888 4.96418 13.3616L11.9168 19.8928C11.9479 19.922 11.9753 19.9477 12 19.9708C12.0247 19.9477 12.0521 19.922 12.0832 19.8928L19.0358 13.3616C20.71 11.7888 20.9133 9.2007 19.5052 7.38581L19.1959 6.98709ZM12 6.62866C13.7697 3.5573 18.1553 3.19885 20.381 6.06759L20.6904 6.46631C22.5728 8.89249 22.301 12.3524 20.0628 14.4548L13.0927 21.0026C12.9885 21.1005 12.8747 21.2075 12.7673 21.2902C12.6438 21.3853 12.4712 21.4954 12.2407 21.5406C12.0818 21.5718 11.9182 21.5718 11.7593 21.5406C11.5288 21.4954 11.3562 21.3853 11.2327 21.2902C11.1253 21.2075 11.0115 21.1005 10.9073 21.0026L3.93717 14.4548C1.69903 12.3524 1.42724 8.8925 3.30962 6.46632L3.61898 6.06759C5.84473 3.19885 10.2303 3.55729 12 6.62866Z" fill="#000000" /></svg>
                            : <svg className="w-5 h-5 text-red-600" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 21s-8-5.2-8-11.4C4 6.5 6.2 4.5 8.8 4.5c1.4 0 2.6.7 3.2 1.8.6-1.1 1.8-1.8 3.2-1.8 2.6 0 4.8 2 4.8 5.1C20 15.8 12 21 12 21z" />
                            </svg>}                        <span className='text-xs font-medium'>{post.likesCount}</span>
                    </button>
                    <button onClick={toogleComment} aria-label="Comment" className="flex items-center space-x-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded w-full justify-center transition-colors duration-150">
                        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 011.037-.443 48.282 48.282 0 005.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" /></svg>
                        <span>Comment                         <span className="hover:text-blue-600 hover:underline cursor-pointer">{post.commentsCount}</span>
                        </span>
                    </button>
                    <button aria-label="Repost" className="flex items-center space-x-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded w-full justify-center transition-colors duration-150">
                        <span>Repost</span>
                    </button>
                    <button aria-label="Send" className="flex items-center space-x-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 p-2 rounded w-full justify-center transition-colors duration-150">
                        <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" /></svg>
                        <span>Send</span>
                    </button>
                </div>

                {!viewAll ?
                    TopComments()?.slice(0, 3)?.map(comment => <CommentItem key={comment._id} comment={comment}></CommentItem>).slice(0, 2) :
                    commentArr?.map(comment => <CommentItem key={comment._id} comment={comment}></CommentItem>)}


                {viewCmment && <>


                    {post.commentsCount > 3 && (<p className='text-blue-600 font-bold text-xs  cursor-pointer my-3 px-2' onClick={toogleView}>view All Comments</p>)}
                    <CreateComment id={post._id} />
                </>}

            </div>
        </div >

    )
}
