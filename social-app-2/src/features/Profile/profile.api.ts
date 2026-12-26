import axios from "axios"
import type { ProfileRes } from "./interfaces/profile.interface"



export async function getProfile(usersId:string):Promise<ProfileRes> {
    const token = localStorage.getItem('userToken')
    const { data } = await axios.get(`https://route-posts.routemisr.com/users/${usersId}/profile`,
        {headers:
            {Authorization : `Bearer ${token}`} 
        }

        )

    return data


    

}