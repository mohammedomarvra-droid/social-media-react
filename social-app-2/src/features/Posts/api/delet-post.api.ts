



import axios from "axios"
import type { CommentRespons } from "../../comments/interfaces/comment-respons.api"

export async function deletPost(id:string):Promise<CommentRespons> {

    const token = localStorage.getItem("userToken")
    if (!token)
        throw new Error('addComment')


    return await axios.delete(`https://route-posts.routemisr.com/posts/${id}`,  {
        headers: {
            Authorization: `Bearer ${token}`,

        },
    })
}
