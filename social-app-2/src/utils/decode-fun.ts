import { jwtDecode } from "jwt-decode";

export function Decode() {
    try {
        const token = localStorage.getItem('userToken')
        return jwtDecode<{ user: string }>(token ?? '').user
    } catch {
        return null
    }
}