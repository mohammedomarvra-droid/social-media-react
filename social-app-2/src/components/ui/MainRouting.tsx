




import React from 'react'
import { Navigate } from 'react-router-dom'

export default function MainRouting({ children }: { children: React.ReactNode }) {
    const isToken = localStorage.getItem('userToken')
    const returenedVslue = isToken ? <Navigate to={'/feed'}></Navigate> : children

    return returenedVslue
}





















