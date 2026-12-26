import axios from 'axios'
import type { loginDataType } from '../schama/Login.schema'



export async function Signin(formData: loginDataType) {
    const {data} =await axios.post('https://route-posts.routemisr.com/users/signin',formData)
    return data
}