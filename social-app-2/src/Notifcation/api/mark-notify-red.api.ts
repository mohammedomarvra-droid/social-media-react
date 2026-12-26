
import axios from "axios"

export async function markNotifcation(notifyId:string):Promise<any> {

    const token = localStorage.getItem("userToken")
    if (!token)
        throw new Error('addComment')


    const {data}= await axios.patch(`https://route-posts.routemisr.com/notifications/${notifyId}/read`,null,  {
        headers: {
            Authorization: `Bearer ${token}`,

        },
    })
    return data
}




export async function markAllRead():Promise<any> {

    const token = localStorage.getItem("userToken")
    if (!token)
        throw new Error('addComment')


    const {data}= await axios.patch(`https://route-posts.routemisr.com/notifications/read-all`,null,  {
        headers: {
            Authorization: `Bearer ${token}`,

        },
    })
    return data
}
