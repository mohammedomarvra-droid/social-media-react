import axios from "axios"

type ChangePasswordBody = { password: string; newPassword: string }

export async function changePassword({ password, newPassword }: ChangePasswordBody) {
    const token = localStorage.getItem('userToken')
    const { data } = await axios.patch(
        "https://route-posts.routemisr.com/users/change-password",
        { password, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
    )
    return data
}