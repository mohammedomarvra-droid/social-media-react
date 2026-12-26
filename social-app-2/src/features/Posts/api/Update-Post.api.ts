import axios from "axios"





export async function UpDatePost(id: string, body: string, image?: File) {
    const token = localStorage.getItem('userToken')
    if (!token) throw new Error("No token")
    const formData = new FormData()
    formData.append('body', body)
    if (image) formData.append("image", image)

    const { data } = await axios.put(`https://route-posts.routemisr.com/posts/${id}`, formData,

        {
            headers:
            {
                Authorization: `Bearer ${token}`
            }
        }
    )
    return data
}
