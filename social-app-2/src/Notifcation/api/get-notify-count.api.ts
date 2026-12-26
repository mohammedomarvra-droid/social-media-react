
import axios from "axios"


export interface Root {
    success: boolean
    message: string
    data: Data
}

export interface Data {
    unreadCount: number
}


export async function getNotifcationCount(): Promise<Root> {

    const token = localStorage.getItem("userToken")
    if (!token)
        throw new Error('addComment')


    const { data } = await axios.get(`https://route-posts.routemisr.com/notifications/unread-count`, {
        headers: {
            Authorization: `Bearer ${token}`,

        },
    })
    return data
}
