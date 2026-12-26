


import axios from "axios";
import type { FeedRes } from "../../feed/interfaces/feed.interface";

export async function getMyPosts(userId: string):Promise<FeedRes> {
    const token = localStorage.getItem('userToken')
    if (!token)
        throw new Error('login forst')
    const { data } = await axios.get(`https://route-posts.routemisr.com/users/${userId}/posts`, {
        headers: { Authorization: `Bearer ${token} ` },
    })
    return data
}


