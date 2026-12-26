
import axios from "axios";

export async function getPostDeatils(postId:string):Promise<any> {
const token = localStorage.getItem("userToken")
console.log(token);
if(!token) throw new Error()


    const {data}= await axios.get( 
        `https://route-posts.routemisr.com/posts/${postId}`,
        {
            headers:{
            Authorization : `Bearer ${token}`,

            },
        },

    );
    
    
    return data
}