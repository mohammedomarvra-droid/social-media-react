



import axios from "axios"
import type { CommentRespons } from "../../interfaces/comment-respons.api"

export async function getComment(id:string):Promise<CommentRespons> {

    const token = localStorage.getItem("userToken")
    if (!token)
        throw new Error('addComment')


    return await axios.get(`https://route-posts.routemisr.com/posts/${id}/comments?page=1&limit=10`,  {
        headers: {
            Authorization: `Bearer ${token}`,

        },
    })
}