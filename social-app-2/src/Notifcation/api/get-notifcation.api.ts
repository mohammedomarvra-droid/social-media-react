import axios from "axios"
import type { NotifiRes } from "../interfecec/norify-res.interfece"

export async function getNotifcation(): Promise<NotifiRes> {
    const token = localStorage.getItem("userToken")
    if (!token)
        throw new Error('No token')

    const { data } = await axios.get(`https://route-posts.routemisr.com/notifications?page=1&limit=10`, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    })
    return data
}