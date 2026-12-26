import axios from "axios"

export async function updateCom(postId: string, commentId: string, formData: FormData) {
    const token = localStorage.getItem("userToken")
    if (!token) throw new Error("No token")

    const { data } = await axios.put(
        `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
    )
    return data
}