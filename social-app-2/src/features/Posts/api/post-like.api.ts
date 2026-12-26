//https://route-posts.routemisr.com/posts//like











import axios from "axios"
import type { likeRes } from "../interfass/like.interfacai"

export async function likePost(id:string):Promise<likeRes> {

    const token = localStorage.getItem("userToken")
    if (!token)
        throw new Error('addComment')


    const {data}= await axios.put(`https://route-posts.routemisr.com/posts/${id}/like
`,null,  {
        headers: {
            Authorization: `Bearer ${token}`,

        },
    })
    return data
}
