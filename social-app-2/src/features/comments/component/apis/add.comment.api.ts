import axios from "axios"

export async function addComment({id,formData}:{id:string,formData:FormData}) {

    const token = localStorage.getItem("userToken")
    if (!token)
        throw new Error('addComment')


    return await axios.post(`https://route-posts.routemisr.com/posts/${id}/comments`, formData, {
        headers: {
            Authorization: `Bearer ${token}`,

        },
    })
}