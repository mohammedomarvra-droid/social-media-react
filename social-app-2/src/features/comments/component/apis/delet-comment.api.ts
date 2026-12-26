import axios from "axios"

export async function deletCom(postId: string, commentId: string) {
    const token = localStorage.getItem("userToken")
    if (!token) throw new Error("No token")

    const { data } = await axios.delete(
        `https://route-posts.routemisr.com/posts/${postId}/comments/${commentId}`,
        { headers: { Authorization: `Bearer ${token}` } }
    )
    return data
}